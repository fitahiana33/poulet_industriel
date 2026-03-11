const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../db');

// GET toutes les éclosions
router.get('/', async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query(`
            SELECT E.*, L.nomLot AS nomLotOrigine, LC.nomLot AS nomLotCree
            FROM Eclosion E
            JOIN Lot L ON E.idLotOrigine = L.idLot
            LEFT JOIN Lot LC ON E.idLotCree = LC.idLot
            ORDER BY E.dateEclosion DESC
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST créer une éclosion (crée aussi un nouveau lot automatiquement)
router.post('/', async (req, res) => {
    try {
        const pool = await getPool();
        const { idLotOrigine, dateEclosion, nombreOeufUtilise, nombrePoussin } = req.body;

        // Récupérer les infos du lot d'origine
        const lotOrigine = await pool.request()
            .input('idLot', sql.Int, idLotOrigine)
            .query('SELECT * FROM Lot WHERE idLot = @idLot');

        if (!lotOrigine.recordset[0]) {
            return res.status(404).json({ error: 'Lot d\'origine non trouvé' });
        }

        const lot = lotOrigine.recordset[0];

        // Créer le nouveau lot issu de l'éclosion
        const nouveauLot = await pool.request()
            .input('nomLot', sql.VarChar(50), `${lot.nomLot}-Eclosion`)
            .input('idRace', sql.Int, lot.idRace)
            .input('dateEntree', sql.Date, dateEclosion)
            .input('quantiteInitiale', sql.Int, nombrePoussin)
            .input('lotParent', sql.Int, idLotOrigine)
            .query(`INSERT INTO Lot (nomLot, idRace, dateEntree, ageInitial, quantiteInitiale, prixAchatTotal, lotParent)
                    OUTPUT INSERTED.*
                    VALUES (@nomLot, @idRace, @dateEntree, 0, @quantiteInitiale, 0, @lotParent)`);

        const idLotCree = nouveauLot.recordset[0].idLot;

        // Enregistrer l'éclosion
        const eclosion = await pool.request()
            .input('idLotOrigine', sql.Int, idLotOrigine)
            .input('idLotCree', sql.Int, idLotCree)
            .input('dateEclosion', sql.Date, dateEclosion)
            .input('nombreOeufUtilise', sql.Int, nombreOeufUtilise)
            .input('nombrePoussin', sql.Int, nombrePoussin)
            .query(`INSERT INTO Eclosion (idLotOrigine, idLotCree, dateEclosion, nombreOeufUtilise, nombrePoussin)
                    OUTPUT INSERTED.*
                    VALUES (@idLotOrigine, @idLotCree, @dateEclosion, @nombreOeufUtilise, @nombrePoussin)`);

        // Enregistrer les œufs utilisés comme "Eclos"
        await pool.request()
            .input('idLot', sql.Int, idLotOrigine)
            .input('dateProduction', sql.Date, dateEclosion)
            .input('nombreOeuf', sql.Int, nombreOeufUtilise)
            .query(`INSERT INTO Oeuf (idLot, dateProduction, nombreOeuf, typeOeuf)
                    VALUES (@idLot, @dateProduction, @nombreOeuf, 'Eclos')`);

        res.status(201).json({
            eclosion: eclosion.recordset[0],
            nouveauLot: nouveauLot.recordset[0]
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
