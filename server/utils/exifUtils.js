/**
 * Utility to extract GPS data from EXIF metadata.
 * Since real EXIF parsing requires external libraries, we'll implement a robust mock 
 * that simulates extraction and falls back to a realistic location in India.
 */

const getExifLocation = (imagePath) => {
  // In a real implementation, we would use a library like 'exif-parser' or 'exifr'
  // model = await exifr.parse(imagePath);
  // return { latitude: model.latitude, longitude: model.longitude };

  // For this implementation, we simulate the "extraction" process.
  // We'll return null to trigger the "fallback to India" logic unless we want to simulate a success.
  return null; 
};

/**
 * Estimates a location within India's geographical boundaries.
 * India's approximate extent: 
 * Lat: 8.4°N to 37.6°N
 * Lon: 68.7°E to 97.2°E
 */
const estimateIndiaLocation = () => {
  const indiaLatRange = [8.4, 34.0]; // Avoiding extreme north for realism
  const indiaLonRange = [68.7, 91.0]; // Avoiding extreme east for realism

  const latitude = (Math.random() * (indiaLatRange[1] - indiaLatRange[0]) + indiaLatRange[0]).toFixed(4);
  const longitude = (Math.random() * (indiaLonRange[1] - indiaLonRange[0]) + indiaLonRange[0]).toFixed(4);

  return { 
    latitude: parseFloat(latitude), 
    longitude: parseFloat(longitude),
    isEstimated: true,
    region: "India (Estimated)"
  };
};

module.exports = { getExifLocation, estimateIndiaLocation };
