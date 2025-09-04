// Simple test script to verify the API works
const http = require('http');

function testEndpoint(path, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3003,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          data: responseData
        });
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function runTests() {
  console.log('Testing Customer Management API...\n');
  
  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const health = await testEndpoint('/health');
    console.log(`   Status: ${health.status}`);
    console.log(`   Response: ${health.data}\n`);

    // Test get customers endpoint
    console.log('2. Testing get customers endpoint...');
    const customers = await testEndpoint('/api/customers');
    console.log(`   Status: ${customers.status}`);
    console.log(`   Response: ${customers.data}\n`);

    // Test create customer
    console.log('3. Testing create customer...');
    const newCustomer = {
      first_name: 'Test',
      last_name: 'User',
      phone_number: '+1234567899',
      email: 'test@example.com'
    };
    const createResult = await testEndpoint('/api/customers', 'POST', newCustomer);
    console.log(`   Status: ${createResult.status}`);
    console.log(`   Response: ${createResult.data}\n`);

    console.log('✅ All API tests completed!');
  } catch (error) {
    console.error('❌ Error testing API:', error.message);
    console.log('\nMake sure the backend server is running with: npm run dev');
  }
}

runTests();
