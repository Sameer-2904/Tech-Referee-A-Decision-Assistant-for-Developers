// Demo script to test Tech Referee API
const http = require('http');

const testQueries = [
  "EC2 vs Lambda for a startup with low budget?",
  "REST vs GraphQL for a mobile app?",
  "SQL vs NoSQL for analytics?",
  "React vs Vue for beginners?"
];

function makeRequest(query) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ query });
    
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/compare',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

async function runDemo() {
  console.log('🏁 Tech Referee Demo\n');
  console.log('Make sure the server is running with: npm start\n');
  
  for (const query of testQueries) {
    try {
      console.log(`❓ Query: ${query}`);
      const response = await makeRequest(query);
      console.log(`📊 Factors: ${response.comparison.analysis.factors.length} identified`);
      console.log(`🤔 Considerations: ${response.comparison.analysis.considerations.length} listed`);
      console.log(`⚖️ Tradeoffs: ${response.comparison.analysis.tradeoffs.length} explained`);
      console.log('---\n');
    } catch (error) {
      console.error(`❌ Error testing "${query}":`, error.message);
    }
  }
}

if (require.main === module) {
  runDemo();
}

module.exports = { makeRequest, testQueries };