export enum CampaignType {
  STATIC = 'Static Image',
  CAROUSEL = 'Carousel Sequence (5 Images)'
}

export enum Niche {
  AI_TECH = 'AI & Tech Transformation',
  VISA = 'Visa Consultancy',
  LAW = 'Law Firm',
  HEALTHCARE = 'Healthcare',
  GENERAL = 'General'
}

export type AspectRatio = '1:1' | '3:4' | '4:3' | '16:9' | '9:16';

export interface StyleAnalysis {
  lighting_setup: string;
  color_grading: string;
  composition: string;
  camera_gear: string;
}

export interface TrendAnalysis {
  visual_trends: string[];
  content_hooks: string[];
  cliches_to_avoid: string[];
}

export interface AdCopy {
  headline: string;
  caption: string;
  hashtags: string[];
}

export interface CreativeConcept {
  imagePrompt: string;
  adCopy: AdCopy;
}

export interface GeneratedAsset extends CreativeConcept {
  id: string;
  imageUrl: string;
  isLoading: boolean;
  error?: string;
}

export interface AppState {
  step: number;
  campaignType: CampaignType;
  niche: Niche;
  styleReferenceImage: string | null;
  subjectReferenceImage: string | null;
  
  // New Inputs replacing userConcept
  campaignObjective: string;
  keyMessage: string;
  
  // Configuration
  aspectRatio: AspectRatio;
  variantCount: number;
  
  // Analysis Data
  styleAnalysis: StyleAnalysis | null;
  subjectDescription: string | null;
  trendAnalysis: TrendAnalysis | null;
  
  // Generated Content
  generatedConcepts: CreativeConcept[];
  finalAssets: GeneratedAsset[];
  
  // Loading States
  isAnalyzing: boolean;
  isGeneratingPrompts: boolean;
  isGeneratingImages: boolean;
}