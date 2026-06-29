const https = require('https');
const data = JSON.stringify({
  model: "meta/llama-3.1-8b-instruct",
  messages: [{ role: 'user', content: 'test' }],
  max_tokens: 10
});

const options = {
  hostname: 'integrate.api.nvidia.com',
  port: 443,
  path: '/v1/chat/completions',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.env.NVIDIA_API_KEY}`,
    'Content-Length': data.length,
    'User-Agent': 'curl/7.68.0'
  },
  timeout: 5000
};

const req = https.request(options, (res) => {
  console.log(`statusCode: ${res.statusCode}`);
  res.on('data', (d) => {
    process.stdout.write(d);
  });
});

req.on('error', (error) => {
  console.error("Request Error:", error);
});

req.on('timeout', () => {
  console.error("Request Timeout!");
  req.destroy();
});

req.write(data);
req.end();
