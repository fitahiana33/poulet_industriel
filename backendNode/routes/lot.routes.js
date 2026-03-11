const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../db');

// GET tous les lots
router.get('/', async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query(`
            SELECT L.*, R.nomRace
            FROM Lot L
            JOIN Race R ON L.idRace = R.idRace
            ORDER BY L.dateEntree DESC
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET un lot par id
router.get('/:id', async (req, res) => {
    try {
        const pool = await getPool();
        const id = parseInt(req.params.id, 10);
        const result = await pool.request()
            .input('id', sql.Int, id)
            .query(`
                SELECT L.*, R.nomRace
                FROM Lot L
                JOIN Race R ON L.idRace = R.idRace
                WHERE L.idLot = @id
            `);
        res.json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST créer un lot
router.post('/', async (req, res) => {
    try {
        const pool = await getPool();
        const { nomLot, idRace, dateEntree, ageInitial, quantiteInitiale, prixAchatTotal, lotParent } = req.body;
        const result = await pool.request()
            .input('nomLot', sql.VarChar(50), nomLot)
            .input('idRace', sql.Int, idRace)
            .input('dateEntree', sql.Date, dateEntree)
            .input('ageInitial', sql.Int, ageInitial || 0)
            .input('quantiteInitiale', sql.Int, quantiteInitiale)
            .input('prixAchatTotal', sql.Decimal(12, 2), prixAchatTotal || 0)
            .input('lotParent', sql.Int, lotParent || null)
            .query(`INSERT INTO Lot (nomLot, idRace, dateEntree, ageInitial, quantiteInitiale, prixAchatTotal, lotParent)
                    OUTPUT INSERTED.*
                    VALUES (@nomLot, @idRace, @dateEntree, @ageInitial, @quantiteInitiale, @prixAchatTotal, @lotParent)`);
        res.status(201).json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT modifier un lot
router.put('/:id', async (req, res) => {
    try {
        const pool = await getPool();
        const id = parseInt(req.params.id, 10);
        const { nomLot, idRace, dateEntree, ageInitial, quantiteInitiale, prixAchatTotal, estVendu } = req.body;
        await pool.request()
            .input('id', sql.Int, id)
            .input('nomLot', sql.VarChar(50), nomLot)
            .input('idRace', sql.Int, idRace)
            .input('dateEntree', sql.Date, dateEntree)
            .input('ageInitial', sql.Int, ageInitial)
            .input('quantiteInitiale', sql.Int, quantiteInitiale)
            .input('prixAchatTotal', sql.Decimal(12, 2), prixAchatTotal)
            .input('estVendu', sql.Bit, estVendu || false)
            .query(`UPDATE Lot SET nomLot=@nomLot, idRace=@idRace, dateEntree=@dateEntree, ageInitial=@ageInitial,
                    quantiteInitiale=@quantiteInitiale, prixAchatTotal=@prixAchatTotal, estVendu=@estVendu
                    WHERE idLot=@id`);
        res.json({ message: 'Lot mis à jour' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE un lot
router.delete('/:id', async (req, res) => {
    try {
        const pool = await getPool();
        const id = parseInt(req.params.id, 10);
        await pool.request()
            .input('id', sql.Int, id)
            .query('DELETE FROM Lot WHERE idLot = @id');
        res.json({ message: 'Lot supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
