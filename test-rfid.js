const http = require('http');

const postData = JSON.stringify({
  comPort: "COM5",
  gateId: "gate_in"
});

const options = {
  hostname: 'localhost',
  port: 3333,
  path: '/api/v1/gate-staff/rfid/alertStream',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer gate-staff',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log('Connecting to RFID stream...');
console.log('URL:', `http://${options.hostname}:${options.port}${options.path}`);
console.log('Data:', postData);
console.log('---');

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers)}`);
  console.log('---');
  
  res.on('data', (chunk) => {
    const data = chunk.toString();
    console.log(`[${new Date().toISOString()}] Received: ${data}`);
  });
  
  res.on('end', () => {
    console.log('Connection ended');
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.write(postData);
req.end();

// Keep the process running
process.on('SIGINT', () => {
  console.log('\nDisconnecting...');
  req.destroy();
  process.exit(0);
});
