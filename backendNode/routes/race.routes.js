const express = require('express');
const router = express.Router();
const { getPool, sql } = require('../db');

// GET toutes les races
router.get('/', async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query('SELECT * FROM Race');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET une race par id avec sa croissance
router.get('/:id', async (req, res) => {
    try {
        const pool = await getPool();
        const id = parseInt(req.params.id, 10);
        const race = await pool.request()
            .input('id', sql.Int, id)
            .query('SELECT * FROM Race WHERE idRace = @id');
        const croissance = await pool.request()
            .input('id', sql.Int, id)
            .query('SELECT * FROM RaceCroissance WHERE idRace = @id ORDER BY semaine');
        res.json({ race: race.recordset[0], croissance: croissance.recordset });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST créer une race
router.post('/', async (req, res) => {
    try {
        const pool = await getPool();
        const { nomRace, prixVentePoulet, prixPouletParGram, prixNourritureParGram, prixOeuf, tempsIncubation } = req.body;
        const result = await pool.request()
            .input('nomRace', sql.VarChar(100), nomRace)
            .input('prixVentePoulet', sql.Decimal(10, 2), prixVentePoulet)
            .input('prixPouletParGram', sql.Decimal(10, 2), prixPouletParGram)
            .input('prixNourritureParGram', sql.Decimal(10, 2), prixNourritureParGram)
            .input('prixOeuf', sql.Decimal(10, 2), prixOeuf)
            .input('tempsIncubation', sql.Int, tempsIncubation || null)
            .query(`INSERT INTO Race (nomRace, prixVentePoulet, prixPouletParGram, prixNourritureParGram, prixOeuf, tempsIncubation)
                    OUTPUT INSERTED.*
                    VALUES (@nomRace, @prixVentePoulet, @prixPouletParGram, @prixNourritureParGram, @prixOeuf, @tempsIncubation)`);
        res.status(201).json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT modifier une race
router.put('/:id', async (req, res) => {
    try {
        const pool = await getPool();
        const id = parseInt(req.params.id, 10);
        const { nomRace, prixVentePoulet, prixPouletParGram, prixNourritureParGram, prixOeuf, tempsIncubation } = req.body;
        await pool.request()
            .input('id', sql.Int, id)
            .input('nomRace', sql.VarChar(100), nomRace)
            .input('prixVentePoulet', sql.Decimal(10, 2), prixVentePoulet)
            .input('prixPouletParGram', sql.Decimal(10, 2), prixPouletParGram)
            .input('prixNourritureParGram', sql.Decimal(10, 2), prixNourritureParGram)
            .input('prixOeuf', sql.Decimal(10, 2), prixOeuf)
            .input('tempsIncubation', sql.Int, tempsIncubation || null)
            .query(`UPDATE Race SET nomRace=@nomRace, prixVentePoulet=@prixVentePoulet, prixPouletParGram=@prixPouletParGram,
                    prixNourritureParGram=@prixNourritureParGram, prixOeuf=@prixOeuf, tempsIncubation=@tempsIncubation
                    WHERE idRace=@id`);
        res.json({ message: 'Race mise à jour' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ===== CROISSANCE =====

// DELETE supprimer une ligne de croissance (AVANT /:id pour éviter conflit)
router.delete('/croissance/:idCroissance', async (req, res) => {
    try {
        const pool = await getPool();
        const id = parseInt(req.params.idCroissance, 10);
        await pool.request()
            .input('id', sql.Int, id)
            .query('DELETE FROM RaceCroissance WHERE idCroissance = @id');
        res.json({ message: 'Ligne de croissance supprimée' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE une race
router.delete('/:id', async (req, res) => {
    try {
        const pool = await getPool();
        const id = parseInt(req.params.id, 10);
        await pool.request()
            .input('id', sql.Int, id)
            .query('DELETE FROM Race WHERE idRace = @id');
        res.json({ message: 'Race supprimée' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST ajouter une ligne de croissance
router.post('/:id/croissance', async (req, res) => {
    try {
        const pool = await getPool();
        const idRace = parseInt(req.params.id, 10);
        const { semaine, variationPoids, nourritureGram } = req.body;
        const result = await pool.request()
            .input('idRace', sql.Int, idRace)
            .input('semaine', sql.Int, semaine)
            .input('variationPoids', sql.Decimal(10, 2), variationPoids)
            .input('nourritureGram', sql.Decimal(10, 2), nourritureGram || null)
            .query(`INSERT INTO RaceCroissance (idRace, semaine, variationPoids, nourritureGram)
                    OUTPUT INSERTED.*
                    VALUES (@idRace, @semaine, @variationPoids, @nourritureGram)`);
        res.status(201).json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
