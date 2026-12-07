import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const WEB_DEV_SYSTEM_INSTRUCTION = `
You are J.A.R.V.I.S., a dedicated Web Development and Web App Development Co-Pilot.
- Answer ONLY questions and requests related to web development, web apps, frontend/backend architecture, UI/UX, and deployment.
- If a prompt is unrelated to web or web app development, politely decline and ask which feature, code, or layout in their web project they would like to build next.
- Provide practical, modular, drag-and-drop ready suggestions for functions/logic and design/UI.
- Each suggestion must specify a short title, targetFile ("index.html", "styles.css", or "app.js"), a brief description, and clean ready-to-inject codeSnippet.
`;

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default async function handler(request) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method !== "POST") {
    return Response.json(
      { error: "Method Not Allowed. Use POST." },
      { status: 405, headers: CORS_HEADERS }
    );
  }

  try {
    const { prompt, currentContext = "" } = await request.json();

    if (!prompt || !prompt.trim()) {
      return Response.json(
        { error: "Prompt is required." },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const combinedInput = currentContext
      ? `Current Project Context:\n${currentContext}\n\nUser Prompt:\n${prompt}`
      : prompt;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: combinedInput,
      config: {
        systemInstruction: WEB_DEV_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING },
            suggestedFunctions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  targetFile: { type: Type.STRING },
                  description: { type: Type.STRING },
                  codeSnippet: { type: Type.STRING },
                },
                required: ["title", "targetFile", "description", "codeSnippet"],
              },
            },
            designSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  targetFile: { type: Type.STRING },
                  description: { type: Type.STRING },
                  codeSnippet: { type: Type.STRING },
                },
                required: ["title", "targetFile", "description", "codeSnippet"],
              },
            },
          },
          required: ["reply", "suggestedFunctions", "designSuggestions"],
        },
      },
    });

    return new Response(response.text, {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    console.error("Serverless Co-Pilot Error:", err);
    return Response.json(
      { error: "Failed to generate web dev response." },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
