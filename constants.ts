import { Niche } from "./types";

export const NICHE_PROMPTS: Record<Niche, string> = {
  [Niche.AI_TECH]: `
    Theme: "AI Transformation" and "Future of Work."
    Aesthetic: Dark, futuristic, sophisticated. Background should be dark, abstract digital landscape with glowing circuit patterns.
    Color Palette: Dark red and glowing orange/magenta against deep black/dark grey. Light for emphasis.
    Key Elements: Central glowing element (digital brain/neural network). Surrounding connected panels showing data analytics, automation, smart interfaces.
    Mood: Innovative, powerful, intelligent, forward-thinking.
    Composition Guideline: Glowing digital brain at center, connected by data streams to floating screens/elements.
  `,
  [Niche.VISA]: "Ensure the imagery exudes trust, global mobility, and success. Avoid overly bureaucratic visuals; focus on human emotion and relief.",
  [Niche.LAW]: "Maintain a tone of authority, protection, and professionalism. Lighting should be serious but approachable. Avoid cartoonish depictions of gavels.",
  [Niche.HEALTHCARE]: "Focus on care, sterility without coldness, and patient well-being. diverse representation is key. Soft, clean lighting.",
  [Niche.GENERAL]: "Create high-quality, professional commercial imagery suitable for top-tier advertising."
};

export const STEP_LABELS = [
  "Campaign Setup",
  "Analysis",
  "Strategy & Prompts",
  "Production"
];