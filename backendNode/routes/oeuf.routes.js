const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../db');

// GET tous les œufs
router.get('/', async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query(`
            SELECT O.*, L.nomLot
            FROM Oeuf O
            JOIN Lot L ON O.idLot = L.idLot
            ORDER BY O.dateProduction DESC
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET œufs par lot
router.get('/lot/:idLot', async (req, res) => {
    try {
        const pool = await getPool();
        const idLot = parseInt(req.params.idLot, 10);
        const result = await pool.request()
            .input('idLot', sql.Int, idLot)
            .query('SELECT * FROM Oeuf WHERE idLot = @idLot ORDER BY dateProduction DESC');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST enregistrer des œufs
router.post('/', async (req, res) => {
    try {
        const pool = await getPool();
        const { idLot, dateProduction, nombreOeuf, typeOeuf } = req.body;
        const result = await pool.request()
            .input('idLot', sql.Int, idLot)
            .input('dateProduction', sql.Date, dateProduction)
            .input('nombreOeuf', sql.Int, nombreOeuf)
            .input('typeOeuf', sql.VarChar(20), typeOeuf || 'Normal')
            .query(`INSERT INTO Oeuf (idLot, dateProduction, nombreOeuf, typeOeuf)
                    OUTPUT INSERTED.*
                    VALUES (@idLot, @dateProduction, @nombreOeuf, @typeOeuf)`);
        res.status(201).json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE un enregistrement d'œufs
router.delete('/:id', async (req, res) => {
    try {
        const pool = await getPool();
        const id = parseInt(req.params.id, 10);
        await pool.request()
            .input('id', sql.Int, id)
            .query('DELETE FROM Oeuf WHERE idOeuf = @id');
        res.json({ message: 'Enregistrement d\'œufs supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
