import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured on the server." },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const audioFile = formData.get("audio") as File | null;
    const part = (formData.get("part") as string) || "Speaking";
    const question = (formData.get("question") as string) || "";

    if (!audioFile) {
      return NextResponse.json({ error: "No audio file provided." }, { status: 400 });
    }

    const arrayBuffer = await audioFile.arrayBuffer();
    const base64Audio = Buffer.from(arrayBuffer).toString("base64");
    const mimeType = audioFile.type || "audio/webm";

    const prompt = `You are an official Uzbekistan UzBMB (DTM) Multi-Level Speaking Exam examiner.
Listen to the candidate's audio response for ${part}.
Prompt/Question: "${question}"

Evaluate the response using the official UzBMB Multi-Level Speaking rubric (0 to 75 points):
- C1: 65–75 points
- B2: 51–64 points
- B1: 38–50 points
- Below B1: 1–37 points

Judge across the 4 official criteria:
1. Lexical Range & Accuracy (Vocabulary)
2. Grammatical Range & Accuracy
3. Spoken Fluency & Coherence
4. Task Fulfilment & Appropriateness

Return ONLY valid JSON (no markdown fences) with this exact structure:
{
  "score": <number 0-75>,
  "cefrLevel": "<Below B1 | B1 | B2 | C1>",
  "transcript": "<short transcript of what the candidate said>",
  "criteria": {
    "lexical": { "score": <0-75>, "comment": "<1 sentence>" },
    "grammar": { "score": <0-75>, "comment": "<1 sentence>" },
    "fluency": { "score": <0-75>, "comment": "<1 sentence>" },
    "taskFulfilment": { "score": <0-75>, "comment": "<1 sentence>" }
  },
  "feedback": "<2-3 sentences of constructive advice to reach the next CEFR level>"
}`;

    const models = ["gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.8-flash-lite"];
    let res: Response | null = null;
    let lastErr = "";

    for (const model of models) {
      for (let attempt = 0; attempt < 2; attempt++) {
        res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    { text: prompt },
                    { inlineData: { mimeType, data: base64Audio } }
                  ]
                }
              ],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: 0.3
              }
            })
          }
        );
        if (res.ok) break;
        lastErr = await res.text();
        if (res.status !== 503 && res.status !== 429) break;
        await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
      }
      if (res?.ok) break;
    }

    if (!res || !res.ok) {
      return NextResponse.json(
        { error: `Gemini API error: ${lastErr}` },
        { status: res?.status || 503 }
      );
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return NextResponse.json({ error: "Empty response from Gemini" }, { status: 502 });
    }

    return NextResponse.json(JSON.parse(rawText));
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Evaluation failed" },
      { status: 500 }
    );
  }
}
