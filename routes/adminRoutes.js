const express = require('express');
const router = express.Router();
const { approveSighting, approveExtinctSpecies } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');

// Middleware to check for moderator or admin role (can be implemented later)
router.put('/approve-sighting/:id', protect, approveSighting);
router.put('/approve-extinct/:id', protect, approveExtinctSpecies);

module.exports = router;
