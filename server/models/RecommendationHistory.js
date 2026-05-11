const mongoose = require('mongoose');

const recommendationHistorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  location: {
    latitude: { type: Number },
    longitude: { type: Number },
  },
  soilData: {
    soilType: String,
    pH: Number,
    nitrogen: Number,
    phosphorus: Number,
    potassium: Number,
    moisture: Number,
  },
  weatherData: {
    temperature: Number,
    humidity: Number,
    rainfall: Number,
  },
  recommendedCrop: {
    type: String,
    required: true,
  },
  uploadedImage: {
    type: String, // Path or URL to the uploaded image
  }
}, { timestamps: true });

module.exports = mongoose.model('RecommendationHistory', recommendationHistorySchema);
