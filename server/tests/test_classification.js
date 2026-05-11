const { isSoilImage } = require('../utils/classifier');
const path = require('path');

const testImages = [
  { path: 'uploads/1773818469611.jpg', expected: false, description: 'Person image' },
  { path: 'uploads/1773818267903.jpg', expected: true, description: 'Soil image' }
];

async function runTests() {
  console.log('Running Classification Tests...');
  
  for (const test of testImages) {
    const fullPath = path.join(__dirname, '..', test.path);
    console.log(`\nTesting: ${test.description} (${test.path})`);
    
    try {
      const result = await isSoilImage(fullPath);
      console.log(`Result: ${result ? 'Valid Soil' : 'Invalid Image'}`);
      console.log(`Expected: ${test.expected ? 'Valid Soil' : 'Invalid Image'}`);
      
      if (result === test.expected) {
        console.log('✅ TEST PASSED');
      } else {
        console.log('❌ TEST FAILED');
      }
    } catch (err) {
      console.error('Test error:', err);
    }
  }
}

runTests().then(() => {
  console.log('\nTests completed.');
  process.exit(0);
});
