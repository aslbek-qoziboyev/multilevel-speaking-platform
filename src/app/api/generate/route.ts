import { NextResponse } from "next/server";
import { ExamSet } from "@/types/exam";

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured on the server." },
      { status: 500 }
    );
  }

  let topicHint = "any interesting everyday & academic topics";
  try {
    const body = await request.json();
    if (body?.topic && typeof body.topic === "string" && body.topic.trim()) {
      topicHint = body.topic.trim();
    }
  } catch {
    // ignore empty body
  }

  const prompt = `Generate a complete Multi-Level Speaking Exam set in valid JSON format (no markdown fences, raw JSON only) for CEFR B2 level.
Topic focus/inspiration: ${topicHint}.

Follow this exact TypeScript structure:
{
  "id": "ai-generated-<timestamp>",
  "title": "AI Generated Exam · <Short Title>",
  "subtitle": "<Part 1.2 topic> · <Part 1.1 topics> · <Part 2> · <Part 3>",
  "date": "AI Generated",
  "level": "B2 Multi-Level",
  "part1_1": [
    {
      "id": "ai-p11-q1",
      "topic": "<Topic 1>",
      "question": "<Question 1>",
      "prepSeconds": 10,
      "speakSeconds": 30,
      "sampleAnswer": "<Natural B2 answer, ~45-55 words>",
      "keyPhrases": ["<phrase1>", "<phrase2>"]
    },
    {
      "id": "ai-p11-q2",
      "topic": "<Topic 2>",
      "question": "<Question 2>",
      "prepSeconds": 10,
      "speakSeconds": 30,
      "sampleAnswer": "<Natural B2 answer, ~45-55 words>",
      "keyPhrases": ["<phrase1>", "<phrase2>"]
    },
    {
      "id": "ai-p11-q3",
      "topic": "<Topic 3>",
      "question": "<Question 3>",
      "prepSeconds": 10,
      "speakSeconds": 30,
      "sampleAnswer": "<Natural B2 answer, ~45-55 words>",
      "keyPhrases": ["<phrase1>", "<phrase2>"]
    }
  ],
  "part1_2": {
    "topic": "<Contrasting Topic, e.g. Shopping Online vs In-Store>",
    "picture1": {
      "label": "Picture 1 — <Side 1>",
      "imageUrl": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
      "alt": "<Description of picture 1>"
    },
    "picture2": {
      "label": "Picture 2 — <Side 2>",
      "imageUrl": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
      "alt": "<Description of picture 2>"
    },
    "questions": [
      {
        "id": "ai-p12-q1",
        "question": "What do you see in these pictures?",
        "prepSeconds": 10,
        "speakSeconds": 45,
        "sampleAnswer": "<Compare both pictures clearly, ~75 words>",
        "keyPhrases": ["<phrase1>", "<phrase2>"]
      },
      {
        "id": "ai-p12-q2",
        "question": "<Advantage/question about Side 1>",
        "prepSeconds": 10,
        "speakSeconds": 30,
        "sampleAnswer": "<B2 answer, ~45 words>",
        "keyPhrases": ["<phrase1>", "<phrase2>"]
      },
      {
        "id": "ai-p12-q3",
        "question": "<Preference/question about Side 2>",
        "prepSeconds": 10,
        "speakSeconds": 30,
        "sampleAnswer": "<B2 answer, ~45 words>",
        "keyPhrases": ["<phrase1>", "<phrase2>"]
      }
    ]
  },
  "part2": {
    "prompt": "Describe <a personal experience/story>.",
    "bullets": ["<Bullet 1>", "<Bullet 2>"],
    "imageUrl": "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=80",
    "imageAlt": "<Illustrative image description>",
    "prepSeconds": 60,
    "speakSeconds": 120,
    "sampleAnswer": "<Structured B2 story with paragraphs separated by \n\n, ~160 words>",
    "keyPhrases": ["<phrase1>", "<phrase2>", "<phrase3>"]
  },
  "part3": {
    "statement": "<Debatable statement>",
    "forPoints": ["<for 1>", "<for 2>", "<for 3>"],
    "againstPoints": ["<against 1>", "<against 2>", "<against 3>"],
    "prepSeconds": 60,
    "speakSeconds": 120,
    "sampleAnswer": "<Balanced B2 discussion with On the one hand / On the other hand / All things considered, ~160 words>",
    "keyPhrases": ["<phrase1>", "<phrase2>", "<phrase3>"]
  },
  "vocabulary": [
    { "id": 1, "part": "PART 1.1", "english": "<phrase>", "uzbek": "<uzbek translation>" },
    { "id": 2, "part": "PART 1.2", "english": "<phrase>", "uzbek": "<uzbek translation>" },
    { "id": 3, "part": "PART 2", "english": "<phrase>", "uzbek": "<uzbek translation>" },
    { "id": 4, "part": "PART 3", "english": "<phrase>", "uzbek": "<uzbek translation>" }
  ]
}`;

  try {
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
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: 0.8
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

    const examSet: ExamSet = JSON.parse(rawText);
    examSet.id = `ai-${Date.now()}`;
    return NextResponse.json(examSet);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to generate exam" },
      { status: 500 }
    );
  }
}
