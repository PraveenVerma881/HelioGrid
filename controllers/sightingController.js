const Sighting = require('../models/Sighting');

exports.submitSighting = async (req, res) => {
  try {
    const { speciesName, commonName, description, type, lat, lng } = req.body;
    const imageUrl = req.file ? req.file.path : null;

    const sighting = await Sighting.create({
      speciesName, commonName, description, type,
      location: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
      imageUrl,
      submittedBy: req.user._id
    });

    res.status(201).json(sighting);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSightings = async (req, res) => {
    try {
        const { lat, lng, radius } = req.query; // Radius in meters
        let query = { status: 'approved' };
        
        if (lat && lng && radius) {
            query.location = {
                $near: {
                    $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
                    $maxDistance: parseFloat(radius)
                }
            };
        }
        
        const sightings = await Sighting.find(query);
        res.json(sightings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
