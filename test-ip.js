const http = require('http');

// Test the API using your IP address
const options = {
  hostname: '192.168.1.167',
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
    console.log('✅ Success! Server is reachable at 192.168.1.167:3000');
    console.log('Health Check Response:', data);
    process.exit(0);
  });
});

req.on('error', (e) => {
  console.error('❌ Error connecting to 192.168.1.167:3000:', e.message);
  process.exit(1);
});

req.setTimeout(5000, () => {
  console.error('❌ Timeout connecting to server');
  req.destroy();
  process.exit(1);
});

req.end();