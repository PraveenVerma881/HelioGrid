const ExtinctSpecies = require('../models/ExtinctSpecies');
const aiService = require('../services/aiService');

exports.submitExtinctSpecies = async (req, res) => {
  try {
    const { speciesName, commonName, lastSeenYear, description, imageUrl } = req.body;
    let finalDescription = description;

    if (!finalDescription) {
      finalDescription = await aiService.generateSpeciesDescription(speciesName);
    }

    const species = await ExtinctSpecies.create({
      speciesName, commonName, lastSeenYear,
      description: finalDescription,
      imageUrl,
      submittedBy: req.user._id,
      isAIGenerated: !description
    });

    res.status(201).json(species);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getApprovedSpecies = async (req, res) => {
    try {
        const species = await ExtinctSpecies.find({ status: 'approved' });
        res.json(species);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
