const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../db');

// GET suivi global à une date donnée (DOIT être avant /lot/:idLot)
router.get('/global', async (req, res) => {
    try {
        const pool = await getPool();
        const dateRef = req.query.date || new Date().toISOString().split('T')[0];

        const lotsResult = await pool.request()
            .input('dateRef', sql.Date, dateRef)
            .query(`
                SELECT L.idLot, L.nomLot, L.dateEntree, L.quantiteInitiale, L.prixAchatTotal,
                       L.estVendu, L.lotParent, R.nomRace
                FROM Lot L
                JOIN Race R ON L.idRace = R.idRace
                WHERE L.dateEntree <= @dateRef
                ORDER BY L.dateEntree DESC
            `);

        res.json({
            dateReference: dateRef,
            lots: lotsResult.recordset
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET suivi d'un lot à une date donnée
router.get('/lot/:idLot', async (req, res) => {
    try {
        const pool = await getPool();
        const idLot = parseInt(req.params.idLot, 10);
        const dateRef = req.query.date || new Date().toISOString().split('T')[0];

        // Infos du lot + race
        const lotResult = await pool.request()
            .input('idLot', sql.Int, idLot)
            .query(`
                SELECT L.*, R.nomRace, R.prixVentePoulet, R.prixPouletParGram,
                       R.prixNourritureParGram, R.prixOeuf, R.tempsIncubation
                FROM Lot L
                JOIN Race R ON L.idRace = R.idRace
                WHERE L.idLot = @idLot
            `);

        if (!lotResult.recordset[0]) {
            return res.status(404).json({ error: 'Lot non trouvé' });
        }

        const lot = lotResult.recordset[0];

        // Calculer l'âge en semaines à la date de référence
        const dateEntree = new Date(lot.dateEntree);
        const dateReference = new Date(dateRef);
        const diffMs = dateReference - dateEntree;
        const diffSemaines = Math.floor(diffMs / (7 * 24 * 60 * 60 * 1000));
        const ageSemaines = lot.ageInitial + diffSemaines;

        // Récupérer la table de croissance
        const croissance = await pool.request()
            .input('idRace', sql.Int, lot.idRace)
            .query('SELECT * FROM RaceCroissance WHERE idRace = @idRace ORDER BY semaine');

        const tableCroissance = croissance.recordset;

        // Calculer le poids moyen et la consommation totale
        let poidsMoyen = 0;
        let consommationTotale = 0;
        const maxSemaine = tableCroissance.length > 0 ? tableCroissance[tableCroissance.length - 1].semaine : 0;

        for (let s = 0; s <= ageSemaines; s++) {
            const ligne = tableCroissance.find(c => c.semaine === s);
            if (ligne) {
                poidsMoyen += parseFloat(ligne.variationPoids);
                if (ligne.nourritureGram) {
                    consommationTotale += parseFloat(ligne.nourritureGram);
                }
            } else if (s > maxSemaine && tableCroissance.length > 0) {
                // Au-delà de la dernière semaine configurée : poids stable, nourriture stable
                const derniereLigne = tableCroissance[tableCroissance.length - 1];
                if (derniereLigne.nourritureGram) {
                    consommationTotale += parseFloat(derniereLigne.nourritureGram);
                }
            }
        }

        // Nombre de morts à la date de référence
        const mortsResult = await pool.request()
            .input('idLot', sql.Int, idLot)
            .input('dateRef', sql.Date, dateRef)
            .query('SELECT ISNULL(SUM(nombreMort), 0) AS totalMorts FROM MortAkoho WHERE idLot = @idLot AND dateMort <= @dateRef');
        const totalMorts = mortsResult.recordset[0].totalMorts;

        // Nombre actuel de poulets
        const nombreActuel = lot.quantiteInitiale - totalMorts;

        // Ventes de poulets à la date
        const ventePouletResult = await pool.request()
            .input('idLot', sql.Int, idLot)
            .input('dateRef', sql.Date, dateRef)
            .query('SELECT ISNULL(SUM(quantite), 0) AS totalVendu, ISNULL(SUM(quantite * prixUnitaire), 0) AS totalRevenuPoulet FROM VentePoulet WHERE idLot = @idLot AND dateVente <= @dateRef');
        const totalPouletsVendus = ventePouletResult.recordset[0].totalVendu;
        const totalRevenuPoulet = parseFloat(ventePouletResult.recordset[0].totalRevenuPoulet);

        // Nombre réel actuel (moins les vendus)
        const nombreReel = nombreActuel - totalPouletsVendus;

        // Coût total nourriture (par poulet vivant par semaine)
        const coutNourriture = consommationTotale * lot.quantiteInitiale * parseFloat(lot.prixNourritureParGram);

        // Oeufs produits (normaux)
        const oeufsResult = await pool.request()
            .input('idLot', sql.Int, idLot)
            .input('dateRef', sql.Date, dateRef)
            .query("SELECT ISNULL(SUM(nombreOeuf), 0) AS totalOeufs FROM Oeuf WHERE idLot = @idLot AND dateProduction <= @dateRef AND typeOeuf = 'Normal'");
        const totalOeufs = oeufsResult.recordset[0].totalOeufs;

        // Oeufs éclos
        const oeufsEclosResult = await pool.request()
            .input('idLot', sql.Int, idLot)
            .input('dateRef', sql.Date, dateRef)
            .query("SELECT ISNULL(SUM(nombreOeuf), 0) AS totalEclos FROM Oeuf WHERE idLot = @idLot AND dateProduction <= @dateRef AND typeOeuf = 'Eclos'");
        const totalOeufsEclos = oeufsEclosResult.recordset[0].totalEclos;

        // Vente d'œufs
        const venteOeufResult = await pool.request()
            .input('idLot', sql.Int, idLot)
            .input('dateRef', sql.Date, dateRef)
            .query('SELECT ISNULL(SUM(quantite), 0) AS totalOeufsVendus, ISNULL(SUM(quantite * prixUnitaire), 0) AS totalRevenuOeuf FROM VenteOeuf WHERE idLot = @idLot AND dateVente <= @dateRef');
        const totalOeufsVendus = venteOeufResult.recordset[0].totalOeufsVendus;
        const totalRevenuOeuf = parseFloat(venteOeufResult.recordset[0].totalRevenuOeuf);

        // Oeufs restants
        const oeufsRestants = totalOeufs - totalOeufsVendus - totalOeufsEclos;

        // Valeur du lot si vendu maintenant
        const valeurVenteLot = nombreReel * poidsMoyen * parseFloat(lot.prixPouletParGram);
        const valeurOeufs = oeufsRestants * parseFloat(lot.prixOeuf);

        // Bénéfice estimé
        const benefice = (valeurVenteLot + totalRevenuPoulet + totalRevenuOeuf + valeurOeufs)
                        - (parseFloat(lot.prixAchatTotal) + coutNourriture);

        res.json({
            idLot: lot.idLot,
            nomLot: lot.nomLot,
            nomRace: lot.nomRace,
            dateEntree: lot.dateEntree,
            dateReference: dateRef,
            ageSemaines,
            quantiteInitiale: lot.quantiteInitiale,
            nombreActuel: nombreReel,
            totalMorts,
            totalPouletsVendus,
            prixAchatTotal: parseFloat(lot.prixAchatTotal),
            poidsMoyen,
            consommationTotaleParPoulet: consommationTotale,
            coutNourriture,
            valeurVenteLot,
            totalOeufs,
            totalOeufsEclos,
            oeufsRestants,
            valeurOeufs,
            totalRevenuPoulet,
            totalRevenuOeuf,
            benefice,
            estVendu: lot.estVendu,
            lotParent: lot.lotParent
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET poids d'un poulet : /api/suivi/poids?idRace=X&dateDebut=YYYY-MM-DD&dateFin=YYYY-MM-DD
router.get('/poids', async (req, res) => {
    try {
        const pool = await getPool();
        const { idRace, dateDebut, dateFin } = req.query;

        if (!idRace || !dateDebut || !dateFin) {
            return res.status(400).json({ error: 'Paramètres requis : idRace, dateDebut, dateFin' });
        }

        // Vérifier que la race existe
        const raceResult = await pool.request()
            .input('idRace', sql.Int, parseInt(idRace, 10))
            .query('SELECT * FROM Race WHERE idRace = @idRace');

        if (!raceResult.recordset[0]) {
            return res.status(404).json({ error: 'Race non trouvée' });
        }

        const race = raceResult.recordset[0];

        // Calculer le nombre de semaines entre dateDebut et dateFin
        const debut = new Date(dateDebut);
        const fin = new Date(dateFin);
        const diffMs = fin - debut;
        const nombreSemaines = Math.floor(diffMs / (7 * 24 * 60 * 60 * 1000));

        if (nombreSemaines < 0) {
            return res.status(400).json({ error: 'dateFin doit être après dateDebut' });
        }

        // Récupérer la table de croissance de la race
        const croissance = await pool.request()
            .input('idRace', sql.Int, parseInt(idRace, 10))
            .query('SELECT * FROM RaceCroissance WHERE idRace = @idRace ORDER BY semaine');

        const tableCroissance = croissance.recordset;

        // Calculer le poids en sommant les variationPoids de S0 à nombreSemaines
        let poids = 0;
        let consommationTotale = 0;
        const maxSemaine = tableCroissance.length > 0
            ? tableCroissance[tableCroissance.length - 1].semaine : 0;

        for (let s = 0; s <= nombreSemaines; s++) {
            const ligne = tableCroissance.find(c => c.semaine === s);
            if (ligne) {
                poids += parseFloat(ligne.variationPoids);
                if (ligne.nourritureGram) {
                    consommationTotale += parseFloat(ligne.nourritureGram);
                }
            } else if (s > maxSemaine && tableCroissance.length > 0) {
                // Au-delà de la dernière semaine : poids stable, nourriture constante
                const derniereLigne = tableCroissance[tableCroissance.length - 1];
                if (derniereLigne.nourritureGram) {
                    consommationTotale += parseFloat(derniereLigne.nourritureGram);
                }
            }
        }

        res.json({
            nomRace: race.nomRace,
            dateDebut,
            dateFin,
            nombreSemaines,
            poidsGrammes: poids,
            poidsKg: (poids / 1000).toFixed(3),
            consommationTotaleGram: consommationTotale
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
