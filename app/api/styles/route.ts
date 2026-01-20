import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

// Initialize Gemini AI client with API key from environment
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function GET() {
  try {
    // Prompt Gemini to suggest interior design styles
    const prompt = `Generate exactly 6 popular interior design styles suitable for virtual staging.
Return only the style names as a comma-separated list, nothing else.
Examples: Scandinavian, Modern, Minimalist, Industrial, Mediterranean, Japandi, Bohemian, Mid-Century Modern, Contemporary, Traditional, Rustic, Art Deco`;

    // Use Gemini 2.0 Flash model for fast text generation
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    const text = response.candidates[0].content.parts[0].text || "";

    // Parse the comma-separated styles into an array
    const styles = text
      .split(",")
      .map((style) => style.trim())
      .filter((style) => style.length > 0)
      .slice(0, 6); // Ensure exactly 6 styles

    return NextResponse.json({ styles });
  } catch (error) {
    console.error("Error generating styles:", error);

    // Fallback to default styles if API fails
    const defaultStyles = [
      "Scandinavian",
      "Modern",
      "Minimalist",
      "Industrial",
      "Mediterranean",
      "Japandi",
    ];

    return NextResponse.json({ styles: defaultStyles });
  }
}
