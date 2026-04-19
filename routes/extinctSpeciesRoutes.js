const express = require('express');
const router = express.Router();
const { submitExtinctSpecies, getApprovedSpecies } = require('../controllers/extinctSpeciesController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getApprovedSpecies);
router.post('/', protect, submitExtinctSpecies);

module.exports = router;
