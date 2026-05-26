const express = require('express');
const router = express.Router();
const pool = require('../db/pool');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { sendEmail } = require('../utils/email');

const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) { cb(null, uploadDir) },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, uniqueSuffix + path.extname(file.originalname))
    }
});
const upload = multer({ storage: storage });

// POST /complaints
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const { description, severity, latitude, longitude, userId } = req.body;
        let imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
        const lat = parseFloat(latitude) || 0;
        const lng = parseFloat(longitude) || 0;

        const duplicateCheckQuery = `
      SELECT id, votes FROM complaints 
      WHERE status != 'Fixed' AND ST_DWithin(location::geography, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography, 20)
      LIMIT 1;
    `;
        const dupResult = await pool.query(duplicateCheckQuery, [lng, lat]);

        if (dupResult.rows.length > 0) {
            const existingId = dupResult.rows[0].id;
            const upvoted = await pool.query(`UPDATE complaints SET votes = votes + 1, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *`, [existingId]);
            return res.status(200).json({
                success: true, message: 'Duplicate detected within 20m. We added your vote to the existing report.',
                data: upvoted.rows[0], duplicate: true
            });
        }

        const finalSeverity = severity || 'Medium';
        const insertQuery = `
      INSERT INTO complaints (user_id, image_url, description, severity, location) 
      VALUES ($1, $2, $3, $4, ST_SetSRID(ST_MakePoint($5, $6), 4326)) RETURNING *;
    `;
        const result = await pool.query(insertQuery, [userId || null, imageUrl, description, finalSeverity, lng, lat]);

        // Send Email Notification
        sendEmail(
            'admin@potholetracker.com',
            'New Pothole Reported',
            `<p>A new pothole (Severity: ${finalSeverity}) was just reported at ${lat}, ${lng}.</p>`
        );

        res.status(201).json({ success: true, message: 'Complaint submitted', data: result.rows[0], duplicate: false });
    } catch (error) {
        console.error(error); res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET /complaints/stats
router.get('/stats', async (req, res) => {
    try {
        const statsQuery = `
      SELECT 
        COUNT(*) as total_reports,
        SUM(CASE WHEN status = 'Fixed' THEN 1 ELSE 0 END) as fixed_count,
        SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending_count,
        SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) as in_progress_count
      FROM complaints;
    `;
        const result = await pool.query(statsQuery);
        res.json({ success: true, data: result.rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET /complaints
router.get('/', async (req, res) => {
    try {
        // Phase 8: Priority Score & SLA tracking
        const query = `
      SELECT 
        id, user_id, image_url, description, severity, status, votes, created_at,
        ST_X(location::geometry) as longitude,
        ST_Y(location::geometry) as latitude,
        (
          (CASE WHEN severity = 'High' THEN 3 WHEN severity = 'Medium' THEN 2 ELSE 1 END * 0.5) + 
          (votes * 0.3) + 
          (1 * 0.2) -- Placeholder for location importance
        ) as priority_score,
        (status != 'Fixed' AND extract(epoch from (CURRENT_TIMESTAMP - created_at))/86400 > 7) as is_overdue
      FROM complaints
      ORDER BY priority_score DESC, created_at DESC;
    `;
        const result = await pool.query(query);
        res.status(200).json({ success: true, data: result.rows });
    } catch (error) {
        console.error(error); res.status(500).json({ success: false, message: 'Server error' });
    }
});

// PATCH /complaints/:id/status
router.patch('/:id/status', async (req, res) => {
    try {
        const { id } = req.params; const { status } = req.body;
        const result = await pool.query(`UPDATE complaints SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *;`, [status, id]);
        if (result.rows.length === 0) return res.status(404).json({ success: false, message: 'Not found' });

        sendEmail(
            'user@example.com',
            'Pothole Status Updated',
            `<p>Your reported pothole (ID: ${id}) status is now <strong>${status}</strong>.</p>`
        );

        res.json({ success: true, data: result.rows[0] });
    } catch (error) { res.status(500).json({ success: false }); }
});

// POST /complaints/:id/upvote
router.post('/:id/upvote', async (req, res) => {
    try {
        const result = await pool.query(`UPDATE complaints SET votes = votes + 1, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *`, [req.params.id]);
        if (result.rows.length === 0) return res.status(404).json({ success: false });
        res.json({ success: true, data: result.rows[0] });
    } catch (error) { res.status(500).json({ success: false }); }
});

module.exports = router;
