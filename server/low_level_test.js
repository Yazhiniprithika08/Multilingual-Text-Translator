const https = require('https');

const apiKey = "AIzaSyDv2XYk6fV0pifM6sOS5CJ2EsR2UPx1dkU";
const data = JSON.stringify({
  contents: [{ parts: [{ text: "Translate 'Hello' to Spanish. Respond only with the translation." }] }]
});

const options = {
  hostname: 'generativelanguage.googleapis.com',
  port: 443,

  path: `/v1beta/models/gemini-1.0-pro:generateContent?key=${apiKey}`,


  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, (res) => {
  console.log('Status:', res.statusCode);
  let body = '';
  res.on('data', (d) => { body += d; });
  res.on('end', () => {
    console.log('Body:', body);
  });
});

req.on('error', (e) => {
  console.error('Error:', e);
});

req.write(data);
req.end();
