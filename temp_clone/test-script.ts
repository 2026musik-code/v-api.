import { fetch } from 'undici';

async function test() {
  try {
    console.log("Testing API...");
    const res = await fetch('http://localhost:3000/api/test');
    const text = await res.text();
    console.log("/api/test response:", text);

    console.log("Testing chat API...");
    const res2 = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: "Hello", model: "deepseek-ai/deepseek-v4-pro" })
    });
    const text2 = await res2.text();
    console.log("/api/chat response:", text2);
  } catch (err) {
    console.error("Test error:", err);
  }
}
test();
