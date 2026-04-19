const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const colors = require('colors');
const path = require('path');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const sightingRoutes = require('./routes/sightingRoutes');
const extinctSpeciesRoutes = require('./routes/extinctSpeciesRoutes');
const adminRoutes = require('./routes/adminRoutes');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline);
  } catch (error) {
    console.error(`Error: ${error.message}`.red.underline.bold);
    process.exit(1);
  }
};

connectDB();

const app = express();
app.use(express.json());

// Serve static files from the root directory
app.use(express.static(path.join(__dirname)));

app.use('/api/auth', authRoutes);
app.use('/api/sightings', sightingRoutes);
app.use('/api/extinct', extinctSpeciesRoutes);
app.use('/api/admin', adminRoutes);

// Serve index.html for the root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`.yellow));
