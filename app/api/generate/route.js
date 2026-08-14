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

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",

      messages: [
        {
          role: "user",
          content: `
Create a strategic roadmap for the following goal.

Goal: ${goal}
Duration: ${duration}

Create practical phases, objectives, steps, and milestones.
Make the roadmap specific to the goal rather than generic.
          `,
        },
      ],

      response_format: {
        type: "json_schema",
        json_schema: {
          name: "strategic_roadmap",
          strict: true,
          schema: {
            type: "object",
            properties: {
              goal: {
                type: "string",
              },
              overview: {
                type: "string",
              },
              flowchart: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    phase: {
                      type: "string",
                    },
                    objective: {
                      type: "string",
                    },
                    duration: {
                      type: "string",
                    },
                    steps: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          step: {
                            type: "string",
                          },
                          why: {
                            type: "string",
                          },
                        },
                        required: ["step", "why"],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: [
                    "phase",
                    "objective",
                    "duration",
                    "steps",
                  ],
                  additionalProperties: false,
                },
              },
              milestones: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    title: {
                      type: "string",
                    },
                    impact: {
                      type: "string",
                    },
                  },
                  required: ["title", "impact"],
                  additionalProperties: false,
                },
              },
            },
            required: ["goal", "overview", "flowchart", "milestones"],
            additionalProperties: false,
          },
        },
      },

      reasoning_effort: "low",
    });

    const output = completion.choices[0]?.message?.content;

    if (!output) {
      return Response.json(
        { error: "Empty AI response" },
        { status: 500 }
      );
    }

    return Response.json({
      roadmap: output,
    });

  } catch (error) {
    console.error("GROQ ERROR:", error);

    return Response.json(
      {
        error: "AI generation failed",
        details: error?.message,
      },
      { status: 500 }
    );
  }
}