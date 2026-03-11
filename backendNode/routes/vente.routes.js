const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../db');

// ===== VENTE DE POULETS =====

// GET toutes les ventes de poulets
router.get('/poulets', async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query(`
            SELECT V.*, L.nomLot
            FROM VentePoulet V
            JOIN Lot L ON V.idLot = L.idLot
            ORDER BY V.dateVente DESC
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST vendre des poulets
router.post('/poulets', async (req, res) => {
    try {
        const pool = await getPool();
        const { idLot, dateVente, quantite, prixUnitaire } = req.body;
        const result = await pool.request()
            .input('idLot', sql.Int, idLot)
            .input('dateVente', sql.Date, dateVente)
            .input('quantite', sql.Int, quantite)
            .input('prixUnitaire', sql.Decimal(10, 2), prixUnitaire)
            .query(`INSERT INTO VentePoulet (idLot, dateVente, quantite, prixUnitaire)
                    OUTPUT INSERTED.*
                    VALUES (@idLot, @dateVente, @quantite, @prixUnitaire)`);
        res.status(201).json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ===== VENTE D'ŒUFS =====

// GET toutes les ventes d'œufs
router.get('/oeufs', async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query(`
            SELECT V.*, L.nomLot
            FROM VenteOeuf V
            JOIN Lot L ON V.idLot = L.idLot
            ORDER BY V.dateVente DESC
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST vendre des œufs
router.post('/oeufs', async (req, res) => {
    try {
        const pool = await getPool();
        const { idLot, dateVente, quantite, prixUnitaire } = req.body;
        const result = await pool.request()
            .input('idLot', sql.Int, idLot)
            .input('dateVente', sql.Date, dateVente)
            .input('quantite', sql.Int, quantite)
            .input('prixUnitaire', sql.Decimal(10, 2), prixUnitaire)
            .query(`INSERT INTO VenteOeuf (idLot, dateVente, quantite, prixUnitaire)
                    OUTPUT INSERTED.*
                    VALUES (@idLot, @dateVente, @quantite, @prixUnitaire)`);
        res.status(201).json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
