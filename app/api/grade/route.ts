import { NextResponse } from "next/server";

const MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-3-flash-preview",
];

export async function POST(req: Request) {
  try {
    const { level, taskPrompt, studentText } = await req.json();

    if (!studentText || !taskPrompt) {
      return NextResponse.json({ error: "البيانات غير مكتملة" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json({ error: "مفتاح الـ API غير مضبوط" }, { status: 500 });
    }

    const prompt = `You are an official Goethe-Institut examiner for level ${level || "B1"}.
Evaluate the student's German writing submission strictly according to official Goethe assessment criteria.

Task Prompt:
${taskPrompt}

Student's Submission:
${studentText}

Return ONLY valid JSON with this exact structure (write all explanations in clear, friendly Arabic):
{
  "total_score": 0,
  "passed": true,
  "criteria": {
    "aufgabenerfuellung": { "score": 0, "max": 25, "comment_ar": "..." },
    "kohaerenz": { "score": 0, "max": 25, "comment_ar": "..." },
    "wortschatz": { "score": 0, "max": 25, "comment_ar": "..." },
    "strukturen": { "score": 0, "max": 25, "comment_ar": "..." }
  },
  "corrections": [
    {
      "original": "exact wrong phrase",
      "corrected": "natural German correction",
      "explanation_ar": "شرح مبسط بالعربي"
    }
  ],
  "improved_version_de": "A clean, natural ${level || "B1"}-appropriate rewrite.",
  "summary_advice_ar": "نصيحة سريعة في سطرين لتحسين المستوى"
}`;

    let lastError = "لم يتم استلام رد من الذكاء الاصطناعي";

    for (const model of MODELS) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.3,
            },
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        lastError = `خطأ من جوجل (${response.status}): ${data?.error?.message || "غير معروف"}`;
        continue;
      }

      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        const parsed = JSON.parse(rawText);
        return NextResponse.json(parsed);
      }
    }

    return NextResponse.json({ error: lastError }, { status: 502 });
  } catch (error) {
    console.error("Grading error:", error);
    return NextResponse.json({ error: "حدث خطأ غير متوقع أثناء التقييم" }, { status: 500 });
  }
}