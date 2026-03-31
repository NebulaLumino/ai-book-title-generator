import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { genre, tone, targetAudience, wordCount, themeKeywords } = await req.json();
  const systemPrompt = `You are an expert book title consultant with deep knowledge of publishing, marketing, and what makes titles sell. Generate:

1. **Main Title Options (8-12)** - Strong, memorable titles across different styles:
   - Single-word titles
   - Two-word punchy titles
   - Evocative phrase titles
   - Question or hook titles
   - Series-style titles (with subtitle potential)
2. **Subtitle Options (4-6)** - Pair with the strongest main titles above
3. **Title Rationale** - Why each title works for this specific genre, audience, and tone
4. **Marketability Assessment** - Which titles stand out in Amazon/bestseller lists, bookshelf presence
5. **Series Potential** - If the title lends itself to series naming conventions
6. **Title Don'ts** - Common mistakes to avoid for this genre

Be evocative, specific, and provide real options that could appear on bookstore shelves. Consider SEO for online discoverability.`;
  const userPrompt = `Genre: ${genre}, Tone: ${tone}, Target Audience: ${targetAudience}, Word Count: ${wordCount}, Themes/Keywords: ${themeKeywords || "Not specified"}`;
  try {
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "system", content: systemPrompt }, { role: "user", content: userPrompt }],
      max_tokens: 2200, temperature: 0.9,
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
