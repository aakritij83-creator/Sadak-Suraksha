const express = require('express');
const router = express.Router();
const pool = require('../db/pool');

router.get('/', async (req, res) => {
    try {
        // Test database connection along with health
        const result = await pool.query('SELECT NOW() as time');
        res.status(200).json({
            status: 'ok',
            message: 'Pothole API is running',
            db_time: result.rows[0].time
        });
    } catch (err) {
        console.error('Database connection error in health check:', err);
        res.status(503).json({
            status: 'error',
            message: 'Database connection failed',
            details: err.message
        });
    }
});

module.exports = router;
