const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../db');

// GET toutes les mortalités
router.get('/', async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query(`
            SELECT M.*, L.nomLot
            FROM MortAkoho M
            JOIN Lot L ON M.idLot = L.idLot
            ORDER BY M.dateMort DESC
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET mortalités par lot
router.get('/lot/:idLot', async (req, res) => {
    try {
        const pool = await getPool();
        const idLot = parseInt(req.params.idLot, 10);
        const result = await pool.request()
            .input('idLot', sql.Int, idLot)
            .query('SELECT * FROM MortAkoho WHERE idLot = @idLot ORDER BY dateMort DESC');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST enregistrer une mortalité
router.post('/', async (req, res) => {
    try {
        const pool = await getPool();
        const { idLot, dateMort, nombreMort } = req.body;
        const result = await pool.request()
            .input('idLot', sql.Int, idLot)
            .input('dateMort', sql.Date, dateMort)
            .input('nombreMort', sql.Int, nombreMort)
            .query(`INSERT INTO MortAkoho (idLot, dateMort, nombreMort)
                    OUTPUT INSERTED.*
                    VALUES (@idLot, @dateMort, @nombreMort)`);
        res.status(201).json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE une mortalité
router.delete('/:id', async (req, res) => {
    try {
        const pool = await getPool();
        const id = parseInt(req.params.id, 10);
        await pool.request()
            .input('id', sql.Int, id)
            .query('DELETE FROM MortAkoho WHERE idMort = @id');
        res.json({ message: 'Mortalité supprimée' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
