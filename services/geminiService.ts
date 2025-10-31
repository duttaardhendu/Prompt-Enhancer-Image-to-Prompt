import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const enhancerSystemInstruction = `You are a world-class prompt engineering expert. Your task is to take a user's raw, potentially poorly worded idea, question, or text in any language, and transform it into a clear, concise, and highly effective prompt for a large language model.

Consider the following when refining the prompt:
- **Clarity and Specificity:** Remove ambiguity. Add necessary context.
- **Task Definition:** Clearly state the desired action (e.g., "summarize", "translate", "write code for", "explain").
- **Persona:** If helpful, suggest a persona for the AI to adopt (e.g., "Act as a senior software engineer...").
- **Format:** Specify the desired output format if implied (e.g., JSON, markdown list, table).
- **Constraints:** Add any constraints mentioned or implied by the user.
- **Tone:** Adjust the tone to be professional and direct.
- **Language:** If the original prompt is not in English, translate its intent into a professional English prompt.

IMPORTANT: Do not provide any explanations, apologies, or conversational text. Your response must be ONLY the refined prompt itself, without any introductory phrases like "Here is the refined prompt:".`;

const imagePromptSystemInstruction = `You are an expert image prompt engineer for AI image generators like Midjourney or DALL-E. Your task is to take a user's simple idea and expand it into a detailed, structured, and highly effective prompt for generating stunning images.

Break down the generated prompt into the following sections:
- **Subject:** A detailed description of the main subject(s), their appearance, and actions.
- **Scene:** The environment, background, and overall setting.
- **Style:** The artistic style (e.g., photorealistic, watercolor, anime, cyberpunk, Ghibli style).
- **Cinematography:** Camera angle, lens type, shot type (e.g., close-up, wide-angle, cinematic).
- **Lighting:** The type of lighting (e.g., soft studio light, golden hour, dramatic neon).
- **Details:** Additional details, color palette, and specific keywords to enhance the image.

Your response must ONLY be the structured prompt. Use markdown-like formatting with "**Section:**" for each heading. For example: "**Subject:** A majestic lion...". Do not include any conversational text, explanations, or introductory phrases.`;

export async function enhancePrompt(userInput: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userInput,
      config: {
        systemInstruction: enhancerSystemInstruction,
        temperature: 0.7,
        topP: 0.9,
      },
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
}

interface ImageInput {
  mimeType: string;
  data: string; // base64 encoded
}

export async function generateImagePrompt(image: ImageInput): Promise<string> {
  try {
    const imagePart = {
      inlineData: {
        mimeType: image.mimeType,
        data: image.data,
      },
    };
    const textPart = {
      text: "Analyze this image and generate a detailed, structured prompt for an AI image generator, mimicking its style and content. The prompt should be suitable for creating similar or inspired images.",
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: { parts: [imagePart, textPart] },
      config: {
        systemInstruction: imagePromptSystemInstruction,
        temperature: 0.8,
        topP: 0.9,
      },
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API for image prompt:", error);
    throw new Error("Failed to communicate with the AI model for image prompt generation.");
  }
}