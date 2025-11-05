const http = require('http');

// Start Event Merger Service
const startMerger = () => {
  const postData = JSON.stringify({});
  
  const options = {
    hostname: 'localhost',
    port: 3333,
    path: '/api/v1/event-merger/start',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer gate-staff',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  console.log('Starting Event Merger Service...');
  
  const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Event Merger Response:', data);
      checkStatus();
    });
  });

  req.on('error', (e) => {
    console.error(`Error starting Event Merger: ${e.message}`);
  });

  req.write(postData);
  req.end();
};

// Check Event Merger Status
const checkStatus = () => {
  const options = {
    hostname: 'localhost',
    port: 3333,
    path: '/api/v1/event-merger/status',
    method: 'GET',
    headers: {
      'Authorization': 'Bearer gate-staff'
    }
  };

  console.log('Checking Event Merger Status...');
  
  const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Event Merger Status:', data);
      checkBufferStatus();
    });
  });

  req.on('error', (e) => {
    console.error(`Error checking status: ${e.message}`);
  });

  req.end();
};

// Check Buffer Status
const checkBufferStatus = () => {
  const options = {
    hostname: 'localhost',
    port: 3333,
    path: '/api/v1/buffer/status',
    method: 'GET',
    headers: {
      'Authorization': 'Bearer gate-staff'
    }
  };

  console.log('Checking Buffer Status...');
  
  const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Buffer Status:', data);
      checkEvents();
    });
  });

  req.on('error', (e) => {
    console.error(`Error checking buffer status: ${e.message}`);
  });

  req.end();
};

// Check Events
const checkEvents = () => {
  const options = {
    hostname: 'localhost',
    port: 3333,
    path: '/api/v1/event?eventType=rfid_only&limit=5',
    method: 'GET',
    headers: {
      'Authorization': 'Bearer gate-staff'
    }
  };

  console.log('Checking Events...');
  
  const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Events:', data);
      console.log('---');
      console.log('Test completed!');
    });
  });

  req.on('error', (e) => {
    console.error(`Error checking events: ${e.message}`);
  });

  req.end();
};

// Start the test
startMerger();
