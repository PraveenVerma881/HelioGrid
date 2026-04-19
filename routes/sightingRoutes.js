const express = require('express');
const router = express.Router();
const { submitSighting, getSightings } = require('../controllers/sightingController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../utils/uploadUtils');

router.get('/', getSightings);
router.post('/', protect, upload.single('image'), submitSighting);

module.exports = router;
