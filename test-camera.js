const http = require('http');

const data = JSON.stringify({
  ipAddress: "192.168.1.104",
  username: "admin", 
  password: "Doanqlbx@",
  gateId: "gate_in"
});

const options = {
  hostname: 'localhost',
  port: 3333,
  path: '/api/v1/gate-staff/anpr/alertStream',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length,
    'Authorization': 'Bearer gate-staff'
  }
};

console.log('Connecting to camera stream...');
console.log('URL:', `http://${options.hostname}:${options.port}${options.path}`);
console.log('Data:', data);
console.log('---');

const req = http.request(options, (res) => {
  console.log('Status:', res.statusCode);
  console.log('Headers:', JSON.stringify(res.headers, null, 2));
  console.log('---');

  // Handle data chunks
  res.on('data', (chunk) => {
    const timestamp = new Date().toISOString();
    const data = chunk.toString();
    console.log(`[${timestamp}] Received:`, data);
    
    // Parse JSON data
    try {
      const lines = data.split('\n');
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const jsonData = JSON.parse(line.substring(6));
          
          // Save image if it's an image type
          if (jsonData.type === 'image' && jsonData.data) {
            const fs = require('fs');
            const path = require('path');
            
            const imagesDir = path.join(__dirname, 'images');
            if (!fs.existsSync(imagesDir)) {
              fs.mkdirSync(imagesDir, { recursive: true });
            }
            
            const filename = jsonData.filename || `image_${Date.now()}.jpg`;
            const imagePath = path.join(imagesDir, filename);
            const imageBuffer = Buffer.from(jsonData.data, 'base64');
            
            fs.writeFileSync(imagePath, imageBuffer);
            console.log(`💾 Image saved to: ${imagePath}`);
          }
        }
      }
    } catch (error) {
      // Ignore parsing errors for non-JSON data
    }
  });

  // Handle end of response
  res.on('end', () => {
    console.log('Connection ended');
  });

  // Handle errors
  res.on('error', (err) => {
    console.error('Response error:', err);
  });

  // Handle close
  res.on('close', () => {
    console.log('Response closed');
  });
});

// Handle request errors
req.on('error', (err) => {
  console.error('Request error:', err);
});

// Handle request timeout
req.on('timeout', () => {
  console.log('Request timeout');
  req.destroy();
});

// Set timeout to 0 (no timeout)
req.setTimeout(0);

// Write data and end request
req.write(data);
req.end();

// Keep process alive
process.on('SIGINT', () => {
  console.log('\nShutting down...');
  req.destroy();
  process.exit(0);
});

console.log('Test client started. Press Ctrl+C to stop.');
