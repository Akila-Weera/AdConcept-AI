import React, { useState } from 'react';
import { 
  AppState, 
  CampaignType, 
  Niche, 
  GeneratedAsset,
  AspectRatio
} from './types';
import { STEP_LABELS } from './constants';
import * as geminiService from './services/geminiService';
import Step1Inputs from './components/Step1Inputs';
import Step2Style from './components/Step2Style';
import Step3Prompts from './components/Step3Prompts';
import Step4Results from './components/Step4Results';

const initialState: AppState = {
  step: 1,
  campaignType: CampaignType.STATIC,
  niche: Niche.AI_TECH,
  styleReferenceImage: null,
  subjectReferenceImage: null,
  campaignObjective: '',
  keyMessage: '',
  aspectRatio: '3:4', // Default
  variantCount: 1,    // Default
  styleAnalysis: null,
  subjectDescription: null,
  trendAnalysis: null,
  generatedConcepts: [],
  finalAssets: [],
  isAnalyzing: false,
  isGeneratingPrompts: false,
  isGeneratingImages: false,
};

function App() {
  const [state, setState] = useState<AppState>(initialState);

  // -- Actions --

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const handleAnalysis = async () => {
    if (!state.styleReferenceImage) return;
    
    updateState({ isAnalyzing: true });
    try {
      // Agent A1: Style Analysis (Mandatory)
      const stylePromise = geminiService.analyzeStyle(state.styleReferenceImage);
      
      // Agent A2: Subject Analysis (Optional)
      let subjectPromise: Promise<string> | Promise<null> = Promise.resolve(null);
      if (state.subjectReferenceImage) {
        subjectPromise = geminiService.analyzeSubject(state.subjectReferenceImage);
      }

      // Agent A3: Trend Analysis (Mandatory) - Now uses Objective and Key Message
      const trendPromise = geminiService.analyzeTrends(state.niche, state.campaignObjective, state.keyMessage);

      // Run all agents in parallel
      const [styleAnalysis, subjectDescription, trendAnalysis] = await Promise.all([
        stylePromise, 
        subjectPromise,
        trendPromise
      ]);

      updateState({ 
        styleAnalysis, 
        subjectDescription,
        trendAnalysis,
        step: 2, 
        isAnalyzing: false 
      });
    } catch (error) {
      console.error(error);
      alert("Failed to analyze images or trends. Please check your API Key and try again.");
      updateState({ isAnalyzing: false });
    }
  };

  const handleGeneratePrompts = async () => {
    if (!state.styleAnalysis || !state.trendAnalysis) return;

    updateState({ isGeneratingPrompts: true });
    try {
      const concepts = await geminiService.generateCampaignPrompts(
        state.styleAnalysis,
        state.trendAnalysis,
        state.campaignObjective,
        state.keyMessage,
        state.niche,
        state.campaignType,
        state.variantCount,
        state.subjectDescription
      );
      updateState({ 
        generatedConcepts: concepts, 
        step: 3, 
        isGeneratingPrompts: false 
      });
    } catch (error) {
      console.error(error);
      alert("Failed to generate campaign strategy.");
      updateState({ isGeneratingPrompts: false });
    }
  };

  const handleGenerateImages = async () => {
    updateState({ 
      step: 4, 
      isGeneratingImages: true,
      finalAssets: state.generatedConcepts.map((c, i) => ({
        ...c,
        id: `asset-${i}`,
        imageUrl: '',
        isLoading: true
      }))
    });

    const imagePromises = state.generatedConcepts.map(async (concept, index) => {
        try {
            const base64Image = await geminiService.generateImage(concept.imagePrompt, state.aspectRatio);
            
            setState(prev => {
                const newAssets = [...prev.finalAssets];
                if (newAssets[index]) {
                   newAssets[index] = { ...newAssets[index], imageUrl: base64Image, isLoading: false };
                }
                return { ...prev, finalAssets: newAssets };
            });
        } catch (error: any) {
            console.error(`Failed to generate image ${index}`, error);
            setState(prev => {
                const newAssets = [...prev.finalAssets];
                 if (newAssets[index]) {
                   newAssets[index] = { ...newAssets[index], error: error.message || 'Failed', isLoading: false };
                }
                return { ...prev, finalAssets: newAssets };
            });
        }
    });

    await Promise.all(imagePromises);
    updateState({ isGeneratingImages: false });
  };

  const handleRestart = () => {
    setState(initialState);
  };

  // -- Render Helpers --

  const renderStep = () => {
    switch (state.step) {
      case 1:
        return (
          <Step1Inputs
            campaignType={state.campaignType}
            setCampaignType={(t) => updateState({ campaignType: t })}
            niche={state.niche}
            setNiche={(n) => updateState({ niche: n })}
            aspectRatio={state.aspectRatio}
            setAspectRatio={(ar) => updateState({ aspectRatio: ar })}
            variantCount={state.variantCount}
            setVariantCount={(n) => updateState({ variantCount: n })}
            styleReferenceImage={state.styleReferenceImage}
            setStyleReferenceImage={(img) => updateState({ styleReferenceImage: img })}
            subjectReferenceImage={state.subjectReferenceImage}
            setSubjectReferenceImage={(img) => updateState({ subjectReferenceImage: img })}
            campaignObjective={state.campaignObjective}
            setCampaignObjective={(c) => updateState({ campaignObjective: c })}
            keyMessage={state.keyMessage}
            setKeyMessage={(k) => updateState({ keyMessage: k })}
            onNext={handleAnalysis}
            isAnalyzing={state.isAnalyzing}
          />
        );
      case 2:
        return (
          <Step2Style
            styleData={state.styleAnalysis}
            subjectDescription={state.subjectDescription}
            trendData={state.trendAnalysis}
            onBack={() => updateState({ step: 1 })}
            onNext={handleGeneratePrompts}
            isGenerating={state.isGeneratingPrompts}
          />
        );
      case 3:
        return (
          <Step3Prompts
            concepts={state.generatedConcepts}
            setConcepts={(concepts) => updateState({ generatedConcepts: concepts })}
            onBack={() => updateState({ step: 2 })}
            onNext={handleGenerateImages}
            isGeneratingImages={state.isGeneratingImages}
          />
        );
      case 4:
        return (
          <Step4Results
            images={state.finalAssets}
            onRestart={handleRestart}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-brand-500 selection:text-white pb-20">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-brand-600 rounded-lg shadow-lg shadow-brand-500/20"></div>
            <h1 className="text-xl font-bold text-white tracking-tight">AdConcept <span className="text-brand-400">AI</span></h1>
          </div>
          <div className="flex items-center space-x-6 text-sm font-medium">
             {STEP_LABELS.map((label, idx) => (
               <div key={idx} className={`flex items-center ${state.step === idx + 1 ? 'text-brand-400' : state.step > idx + 1 ? 'text-white' : 'text-slate-600'}`}>
                 <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 border ${state.step === idx + 1 ? 'border-brand-400 text-brand-400' : state.step > idx + 1 ? 'bg-brand-600 border-brand-600 text-white' : 'border-slate-700 text-slate-700'}`}>
                   {state.step > idx + 1 ? (
                     <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                   ) : idx + 1}
                 </div>
                 <span className="hidden md:inline">{label}</span>
                 {idx < STEP_LABELS.length - 1 && (
                   <div className={`h-[1px] w-8 mx-2 ${state.step > idx + 1 ? 'bg-slate-500' : 'bg-slate-800'}`}></div>
                 )}
               </div>
             ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
         {renderStep()}
      </main>

    </div>
  );
}

export default App;