const http = require('http');
const { Buffer } = require('buffer');

// Test the health endpoint
const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/health',
  method: 'GET'
};

const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('✅ Health Check Response:', data);
    testCounterAPI();
  });
});

req.on('error', (e) => {
  console.error('❌ Health Check Error:', e.message);
});

req.end();

// Test the counter API
function testCounterAPI() {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/counter/test-event',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('✅ Counter API Response:', data);
      testIncrement();
    });
  });

  req.on('error', (e) => {
    console.error('❌ Counter API Error:', e.message);
  });

  req.end();
}

// Test increment
function testIncrement() {
  const postData = JSON.stringify({ playerId: 'test-player-123' });
  
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/counter/test-event/increment',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('✅ Increment API Response:', data);
      process.exit(0);
    });
  });

  req.on('error', (e) => {
    console.error('❌ Increment API Error:', e.message);
    process.exit(1);
  });

  req.write(postData);
  req.end();
}