import { GoogleGenAI, Type } from "@google/genai";
import { StyleAnalysis, Niche, CampaignType, CreativeConcept, TrendAnalysis, AspectRatio } from "../types";
import { NICHE_PROMPTS } from "../constants";

// Initialize the API client
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Agent A1: The "Style Decoder"
 */
export const analyzeStyle = async (base64Image: string): Promise<StyleAnalysis> => {
  if (!apiKey) throw new Error("API Key is missing. Please set process.env.API_KEY.");

  const base64Data = base64Image.split(',')[1];

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Data
          }
        },
        {
          text: `Analyze this reference image for a high-end commercial ad campaign. 
          Ignore the specific subject (people/objects). Extract only the aesthetic "Vibe".
          Return a JSON object with exactly these 4 fields:
          - lighting_setup
          - color_grading
          - composition
          - camera_gear`
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          lighting_setup: { type: Type.STRING },
          color_grading: { type: Type.STRING },
          composition: { type: Type.STRING },
          camera_gear: { type: Type.STRING },
        },
        required: ["lighting_setup", "color_grading", "composition", "camera_gear"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No analysis returned from Gemini.");
  
  return JSON.parse(text) as StyleAnalysis;
};

/**
 * Agent A2: The "Subject Analyzer"
 */
export const analyzeSubject = async (base64Image: string): Promise<string> => {
  if (!apiKey) throw new Error("API Key is missing.");

  const base64Data = base64Image.split(',')[1];

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Data
          }
        },
        {
          text: `Describe the MAIN SUBJECT of this image in high detail.
          Focus on:
          - Physical appearance (if person: age, ethnicity, hair, clothing)
          - Physical properties (if object: material, shape, color, texture)
          - Key distinctive features
          
          Do NOT describe the background, lighting, or camera angle. Only the subject itself.`
        }
      ]
    },
    config: {
      responseMimeType: "text/plain"
    }
  });

  return response.text || "No subject description available.";
};

/**
 * Agent A3: The "Trend Scout"
 */
export const analyzeTrends = async (niche: Niche, objective: string, keyMessage: string): Promise<TrendAnalysis> => {
  if (!apiKey) throw new Error("API Key is missing");

  const prompt = `
    Act as a Social Media Trend Analyst for the "${niche}" industry.
    The user is planning a campaign.
    Campaign Objective: "${objective}".
    Key Message: "${keyMessage}".
    
    Identify:
    1. Top 3 current visual design trends in this specific niche that align with the objective.
    2. 3 high-performing copywriting hooks or keywords that work well with the key message.
    3. 3 visual cliches or overused tropes to AVOID.
    
    Return JSON.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          visual_trends: { type: Type.ARRAY, items: { type: Type.STRING } },
          content_hooks: { type: Type.ARRAY, items: { type: Type.STRING } },
          cliches_to_avoid: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["visual_trends", "content_hooks", "cliches_to_avoid"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No trend analysis returned.");

  return JSON.parse(text) as TrendAnalysis;
};

/**
 * Agent B: The "Campaign Strategist"
 * Generates structured concepts including Image Prompt AND Ad Copy.
 */
export const generateCampaignPrompts = async (
  style: StyleAnalysis,
  trends: TrendAnalysis,
  objective: string,
  keyMessage: string,
  niche: Niche,
  type: CampaignType,
  variantCount: number,
  subjectDescription?: string | null
): Promise<CreativeConcept[]> => {
  if (!apiKey) throw new Error("API Key is missing");

  const isCarousel = type === CampaignType.CAROUSEL;
  const count = isCarousel ? 5 : variantCount;
  const nicheInstruction = NICHE_PROMPTS[niche];

  const systemPrompt = `You are a world-class Creative Director and Copywriter.
  Your goal is to create a complete social media ad campaign strategy.
  
  Target Audience/Niche Guidelines:
  ${nicheInstruction}
  
  Reference Style DNA (The Visual Look):
  - Lighting: ${style.lighting_setup}
  - Color: ${style.color_grading}
  - Composition: ${style.composition}
  - Gear: ${style.camera_gear}
  
  Market Trend Intelligence:
  - Visual Trends: ${trends.visual_trends.join(', ')}
  - Hooks: ${trends.content_hooks.join(', ')}
  - Avoid Cliches: ${trends.cliches_to_avoid.join(', ')}

  Subject Reference (The Product/Person):
  ${subjectDescription ? `"${subjectDescription}"` : "Create a subject that fits the Objective."}

  Campaign Details:
  - Objective: "${objective}"
  - Key Message / Ad Copy Provided: "${keyMessage}"
  
  Task:
  Generate ${count} distinct ad concepts.
  ${isCarousel 
    ? 'These 5 concepts must form a continuous narrative arc: 1. Hook, 2. Problem, 3. Agitation, 4. Solution, 5. CTA.' 
    : `Create ${count} unique, high-quality ad variations. Each should try a slightly different angle or hook.`
  }
  
  For each concept, return a JSON object with:
  1. image_prompt: You must construct the image prompt strictly following this structured template:

     "Create a premium, [Adjective based on Style/Trends] social media post for [Niche], themed around [Objective].
     Use a [Color Palette from Style DNA] color palette.
     Visual Style:
     – [Background from Style DNA]
     – [Lighting from Style DNA]
     – [Mood/Aesthetic]
     – [Typography Style - e.g. Clean, Modern, Bold]
     Main Visual Concept:
     [Detailed description of the subject and scene based on Subject Reference and Trend Data. Avoid listed cliches. The scene must clearly communicate: ${objective}]
     Include:
     – [List specific visual elements, UI components, or icons]
     Headline (bold text):
     “[Use or adapt the Key Message provided: '${keyMessage}']”
     Subline (accent text):
     “[A short supporting subline related to the Objective]”
     Key Highlights (small text with icons):
     • [Feature 1]
     • [Feature 2]
     Call-To-Action:
     Glowing button with text: “[Short CTA]”
     Footer:
     Small text: www.brand.com
     High-resolution, clean composition, social media optimized."

  2. headline: The primary headline for the post caption (based on '${keyMessage}').
  3. caption: Engaging ad copy body text (max 40 words) that elaborates on the Objective '${objective}'.
  4. hashtags: A list of 3-5 relevant hashtags.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: systemPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            image_prompt: { type: Type.STRING },
            headline: { type: Type.STRING },
            caption: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["image_prompt", "headline", "caption", "hashtags"]
        }
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No prompts generated.");

  const rawData = JSON.parse(text);
  
  // Map to internal type
  return rawData.map((item: any) => ({
    imagePrompt: item.image_prompt,
    adCopy: {
      headline: item.headline,
      caption: item.caption,
      hashtags: item.hashtags
    }
  }));
};

/**
 * Agent C: The "Artist"
 */
export const generateImage = async (prompt: string, aspectRatio: AspectRatio): Promise<string> => {
  if (!apiKey) throw new Error("API Key is missing");

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: prompt }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio, 
      }
    }
  });

  const parts = response.candidates?.[0]?.content?.parts;
  if (!parts) throw new Error("No content returned");

  for (const part of parts) {
    if (part.inlineData && part.inlineData.data) {
      return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image data found in response.");
};