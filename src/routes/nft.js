// hackathon spike, never productized
const express = require('express');
const router = express.Router();

router.get('/badges/:userId', (_req, res) => res.status(501).json({ badges: [] }));
router.post('/mint', (_req, res) => res.status(501).json({ error: 'not_launched' }));

module.exports = router;
