const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const RecommendationHistory = require('../models/RecommendationHistory');
const multer = require('multer');
const path = require('path');
const { isSoilImage } = require('../utils/classifier');
const { getExifLocation, estimateIndiaLocation } = require('../utils/exifUtils');

// Configure Multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Ensure this folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

const getMockPrediction = (latitude, longitude, fileName = '') => {
  const soilTypes = ['Loamy', 'Clay', 'Sandy', 'Silt', 'Peaty','Black','Red Soil',
'Alluvial Soil',
'Laterite Soil',
'Saline Soil',
'Chalky Soil'];
  const crops = ['Wheat', 'Rice', 'Maize', 'Cotton', 'Sugarcane', 'Soybean',
'Jute',
'Groundnut',
'Millets',
'Tea',
'Coffee',
'Cashew',
'Coconut',
'Carrot',
'Watermelon',
'Lettuce',
'Vegetables',
'Paddy',
'Barley',
'Beans',
'Spinach'];
  
  // Use the length or sum of char codes of filename to create a pseudo-random seed
  let seed = 0;
  for (let i = 0; i < fileName.length; i++) {
    seed += fileName.charCodeAt(i);
  }
  
  // Add some true randomness blended with the seed so different uploads have different stats
  const randomFactor = Math.random();
  const indexKey = Math.floor((seed * randomFactor * 100) % soilTypes.length);
  const cropIndex = Math.floor((seed * randomFactor * 100) % crops.length);
  
  return {
    soilData: {
      soilType: soilTypes[indexKey],
      pH: (Math.random() * (8.5 - 5.5) + 5.5).toFixed(1), // 5.5 to 8.5
      nitrogen: Math.floor(Math.random() * 100),
      phosphorus: Math.floor(Math.random() * 100),
      potassium: Math.floor(Math.random() * 100),
      moisture: Math.floor(Math.random() * (80 - 20) + 20),
    },
    weatherData: {
      temperature: Math.floor(Math.random() * (40 - 15) + 15),
      humidity: Math.floor(Math.random() * (90 - 40) + 40),
      rainfall: Math.floor(Math.random() * 300),
    },
    recommendedCrop: crops[cropIndex]
  };
};

// @route   POST api/recommendation/analyze
// @desc    Upload image, coords, get analysis & recommendation
// @access  Private
router.post('/analyze', [auth, upload.single('soilImage')], async (req, res) => {
  try {
    // Image Classification Validation
    if (!req.file) {
      return res.status(400).json({ msg: 'Please upload a soil image' });
    }

    const isValid = await isSoilImage(req.file.path);
    if (!isValid) {
      return res.status(400).json({ msg: 'Unknown Soil' });
    }

    // EXIF Location Detection
    let locationData = getExifLocation(req.file.path);
    let locationSource = 'EXIF';

    if (!locationData) {
      locationData = estimateIndiaLocation();
      locationSource = 'India Fallback';
    }

    const prediction = getMockPrediction(locationData.latitude, locationData.longitude, req.file.filename);

    const newHistory = new RecommendationHistory({
      user: req.user.id,
      location: {
        latitude: locationData.latitude,
        longitude: locationData.longitude
      },
      soilData: prediction.soilData,
      weatherData: prediction.weatherData,
      recommendedCrop: prediction.recommendedCrop,
      uploadedImage: req.file.path
    });

    const savedHistory = await newHistory.save();
    res.json({
      ...savedHistory.toObject(),
      locationSource
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/recommendation/history
// @desc    Get user's recommendation history
// @access  Private
router.get('/history', auth, async (req, res) => {
  try {
    const history = await RecommendationHistory.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
