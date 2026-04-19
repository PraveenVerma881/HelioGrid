const Sighting = require('../models/Sighting');
const ExtinctSpecies = require('../models/ExtinctSpecies');

exports.approveSighting = async (req, res) => {
    try {
        await Sighting.findByIdAndUpdate(req.params.id, { status: 'approved' });
        res.json({ message: 'Sighting approved' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.approveExtinctSpecies = async (req, res) => {
    try {
        await ExtinctSpecies.findByIdAndUpdate(req.params.id, { status: 'approved' });
        res.json({ message: 'Extinct species approved' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
