import OpenAI from "openai";
import type { AIRecommendationRequest, AIRecommendationResponse, SystemSpec } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface AIResponse {
  recommendations: string[];
  reasoning: string;
  confidence: number;
  alternativeOptions?: string[];
}

export async function getAIRecommendations(
  request: AIRecommendationRequest
): Promise<AIRecommendationResponse> {
  try {
    const systemPrompt = `You are SmartSoft AI, an intelligent software bundler assistant. Your role is to analyze user goals and system specifications to recommend the most suitable software packages.

Your recommendations should:
1. Be practical and widely available
2. Consider system compatibility
3. Focus on popular, well-supported software
4. Prioritize open-source and free options when possible
5. Ensure software works well together

Available software categories include:
- Development (IDEs, version control, runtimes)
- Gaming (platforms, utilities)
- Browser (web browsers, extensions)
- Communication (chat, video conferencing)
- Productivity (office suites, note-taking)
- Graphics (image editors, 3D modeling)
- Audio/Video (media players, editors)
- Security (antivirus, VPN)

Respond with JSON containing:
{
  "recommendations": ["Software Name 1", "Software Name 2", ...],
  "reasoning": "Brief explanation of why these tools work well together",
  "confidence": 0.85,
  "alternativeOptions": ["Alternative 1", "Alternative 2"]
}`;

    const userPrompt = `User Goal: "${request.userGoal}"

${
  request.systemSpecs
    ? `System Specifications:
- OS: ${request.systemSpecs.os}
- Architecture: ${request.systemSpecs.architecture}
- CPU: ${request.systemSpecs.cpu}
- RAM: ${request.systemSpecs.ram}
- GPU: ${request.systemSpecs.gpu}
- Storage: ${request.systemSpecs.storage}
`
    : "No system specifications provided."
}

${
  request.preferredCategories && request.preferredCategories.length > 0
    ? `Preferred Categories: ${request.preferredCategories.join(", ")}
`
    : ""
}

Recommend 3-6 software packages that best fit this user's needs. Focus on practical, well-known tools.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 1000,
    });

    const aiResponse: AIResponse = JSON.parse(
      response.choices[0].message.content || "{}"
    );

    return {
      recommendations: aiResponse.recommendations || [],
      reasoning: aiResponse.reasoning || "AI recommendation completed",
      confidence: Math.max(0, Math.min(1, aiResponse.confidence || 0.8)),
      alternativeOptions: aiResponse.alternativeOptions,
    };
  } catch (error) {
    console.error("OpenAI recommendation error:", error);
    
    // Fallback recommendations based on common patterns
    return getFallbackRecommendations(request);
  }
}

// Fallback recommendations when AI is unavailable
function getFallbackRecommendations(request: AIRecommendationRequest): AIRecommendationResponse {
  const goal = request.userGoal.toLowerCase();
  let recommendations: string[] = [];
  let reasoning = "";

  if (goal.includes("game") || goal.includes("unity") || goal.includes("development")) {
    recommendations = ["Visual Studio Code", "Unity Hub", "Git", "Blender"];
    reasoning = "Game development bundle with code editor, game engine, version control, and 3D modeling tools.";
  } else if (goal.includes("web") || goal.includes("frontend") || goal.includes("backend")) {
    recommendations = ["Visual Studio Code", "Node.js", "Google Chrome", "Git"];
    reasoning = "Web development stack with modern editor, runtime, browser for testing, and version control.";
  } else if (goal.includes("content") || goal.includes("video") || goal.includes("streaming")) {
    recommendations = ["OBS Studio", "GIMP", "Audacity", "VLC Media Player"];
    reasoning = "Content creation suite for streaming, image editing, audio editing, and media playback.";
  } else if (goal.includes("office") || goal.includes("productivity") || goal.includes("work")) {
    recommendations = ["LibreOffice", "Google Chrome", "Slack", "Zoom"];
    reasoning = "Productivity bundle with office suite, web browser, team communication, and video conferencing.";
  } else {
    recommendations = ["Google Chrome", "Visual Studio Code", "VLC Media Player", "7-Zip"];
    reasoning = "General-purpose software bundle covering web browsing, text editing, media playback, and file compression.";
  }

  return {
    recommendations,
    reasoning,
    confidence: 0.7,
    alternativeOptions: ["Discord", "Steam", "Firefox", "Spotify"],
  };
}