// Talks to Google Gemini. The API key stays on the server.
export async function askAI(prompt) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw fail(503, "GEMINI_API_KEY is missing in server/.env");

  const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" },
      }),
      signal: AbortSignal.timeout(60000),
    }
  );
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error("Gemini error:", response.status, data.error?.message);
    if (response.status === 429) throw fail(429, "AI free limit reached. Try again later.");
    throw fail(502, "AI request failed. See the server terminal.");
  }

  try {
    const parts = data.candidates[0].content.parts;
    return JSON.parse(parts.map((part) => part.text || "").join(""));
  } catch {
    throw fail(502, "AI sent an unclear answer. Try again.");
  }
}

export function fail(status, message) {
  return Object.assign(new Error(message), { status });
}
