import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req) {
  console.log("API HIT");

  try {
    const { goal, duration } = await req.json();

    if (!goal || !duration) {
      return Response.json(
        { error: "Missing goal or duration" },
        { status: 400 }
      );
    }

    const prompt = `
You are an elite strategic roadmap architect.

Rules:
1. If the goal is unclear, ask for clarification.
2. Do NOT generate illegal or harmful plans.
3. Create high-level strategic flow, not generic advice.
4. Think in phases like a real project architect.

STRICT JSON OUTPUT ONLY.

Structure:

{
  "goal": "",
  "overview": "",
  "flowchart": [
    {
      "phase": "",
      "objective": "",
      "duration": "",
      "steps": [
        {
          "step": "",
          "why": ""
        }
      ]
    }
  ],
  "milestones": [
    {
      "title": "",
      "impact": ""
    }
  ]
}

Goal: ${goal}
Duration: ${duration}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    const output = completion.choices[0]?.message?.content;

    if (!output) {
      return Response.json(
        { error: "Empty AI response" },
        { status: 500 }
      );
    }

    return Response.json({ roadmap: output });

  } catch (error) {
    console.error("GROQ ERROR:", error);
    return Response.json(
      { error: "AI generation failed" },
      { status: 500 }
    );
  }
}