import { NextResponse } from "next/server";
import OpenAI from "openai";
import { calculateMoneyHealthScore, calculateFirePlan } from "@/utils/calculations";
import { generateAdvisorPrompt } from "@/utils/prompts";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Compute Math
    const healthScoreData = calculateMoneyHealthScore(data);
    const firePlanData = calculateFirePlan(data);

    // AI API Call
    let aiInsights = {
      strengths: ["Great start on tracking expenses!"],
      weaknesses: ["Needs more emergency fund."],
      actionPlan: ["Set aside 20% of income.", "Open an ELSS fund."],
      pepTalk: "You are on the right track! Small steps lead to big wealth."
    };

    if (process.env.OPENAI_API_KEY) {
      try {
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const prompt = generateAdvisorPrompt(data, healthScoreData, firePlanData);

        const response = await openai.chat.completions.create({
          model: "gpt-4o-mini", // Use mini for faster hackathon response
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7,
        });

        const rawJson = response.choices[0].message.content?.replace(/^```json/g, "").replace(/```$/g, "");
        if (rawJson) {
           aiInsights = JSON.parse(rawJson);
        }
      } catch (aiError) {
        console.error("OpenAI failed, falling back to mock:", aiError);
      }
    } else {
        console.warn("No OPENAI_API_KEY. Using mock data.");
    }

    return NextResponse.json({
        success: true,
        healthScoreData,
        firePlanData,
        aiInsights
    });
  } catch (err: any) {
    console.error("API Error", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
