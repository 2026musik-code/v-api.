import { fetch } from 'undici';
async function test() {
  console.log("Testing NVIDIA API with UA...");
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.NVIDIA_API_KEY}`,
        'Accept': 'application/json',
        'User-Agent': 'curl/7.68.0'
      },
      body: JSON.stringify({
        model: "meta/llama-3.1-8b-instruct",
        messages: [{ role: 'user', content: 'test' }],
        max_tokens: 10
      }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    console.log("Status:", res.status);
    console.log("Body:", await res.text());
  } catch (err) {
    console.error("Error:", err.message);
  }
}
test();
