import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  const { job, profile, language } = await req.json();

  const prompt = `
You are an experienced freelance software developer.

Language: ${language === "pl" ? "Polish" : "English"}

Freelancer profile:
${profile}

Job description:
${job}

Write a clear, professional freelance proposal in ${
  language === "pl" ? "Polish" : "English"
}.
Rules:
- no emojis
- no AI mention
- concise
- confident but not salesy
`;


  const completion = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return Response.json({
    text: completion.choices[0].message.content,
  });
}
