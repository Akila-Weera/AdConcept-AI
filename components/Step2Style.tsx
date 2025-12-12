import React from 'react';
import { AppState } from '../types';

interface Props {
  styleData: AppState['styleAnalysis'];
  subjectDescription: string | null;
  trendData: AppState['trendAnalysis'];
  onNext: () => void;
  onBack: () => void;
  isGenerating: boolean;
}

const Step2Style: React.FC<Props> = ({ styleData, subjectDescription, trendData, onNext, onBack, isGenerating }) => {
  if (!styleData) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Analysis Complete</h2>
        <p className="text-gray-400">The AI Agents have decoded your references and analyzed the market.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1: Style Analysis (Agent A1) */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-brand-300 border-b border-slate-700 pb-2 flex items-center">
            <span className="bg-brand-900 text-brand-300 text-xs px-2 py-0.5 rounded mr-2">Agent A1</span>
            Style DNA
          </h3>
          
          <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 space-y-3">
             <div>
                <div className="text-gray-500 text-[10px] uppercase font-bold tracking-wider mb-1">Lighting</div>
                <p className="text-white text-sm leading-snug">{styleData.lighting_setup}</p>
             </div>
             <div>
                <div className="text-gray-500 text-[10px] uppercase font-bold tracking-wider mb-1">Color Palette</div>
                <p className="text-white text-sm leading-snug">{styleData.color_grading}</p>
             </div>
             <div>
                <div className="text-gray-500 text-[10px] uppercase font-bold tracking-wider mb-1">Composition</div>
                <p className="text-white text-sm leading-snug">{styleData.composition}</p>
             </div>
             <div>
                <div className="text-gray-500 text-[10px] uppercase font-bold tracking-wider mb-1">Technical Gear</div>
                <p className="text-white text-sm leading-snug">{styleData.camera_gear}</p>
             </div>
          </div>
        </div>

        {/* Column 2: Subject Analysis (Agent A2) */}
        <div className="space-y-4">
           <h3 className="text-lg font-semibold text-brand-300 border-b border-slate-700 pb-2 flex items-center">
             <span className="bg-brand-900 text-brand-300 text-xs px-2 py-0.5 rounded mr-2">Agent A2</span>
             Subject Identity
           </h3>
           <div className={`bg-slate-800 p-5 rounded-xl border border-slate-700 h-full ${!subjectDescription ? 'flex items-center justify-center' : ''}`}>
             {subjectDescription ? (
               <>
                <div className="text-gray-500 text-[10px] uppercase font-bold tracking-wider mb-2">Subject Description</div>
                <p className="text-white text-sm leading-relaxed whitespace-pre-wrap">{subjectDescription}</p>
                <div className="mt-4 p-3 bg-slate-900/50 rounded-lg border border-slate-700 text-xs text-gray-400">
                  <span className="text-brand-400 font-bold">Note:</span> We use this to ensure consistent subject representation in the generated ad.
                </div>
               </>
             ) : (
               <div className="text-center text-gray-500">
                 <p className="mb-2 font-medium">No Subject Reference</p>
                 <p className="text-xs">The subject will be purely generative based on your text concept.</p>
               </div>
             )}
           </div>
        </div>

        {/* Column 3: Trend Analysis (Agent A3) */}
        <div className="space-y-4">
           <h3 className="text-lg font-semibold text-purple-300 border-b border-slate-700 pb-2 flex items-center">
             <span className="bg-purple-900 text-purple-300 text-xs px-2 py-0.5 rounded mr-2">Agent A3</span>
             Market Intelligence
           </h3>
           {trendData ? (
             <div className="space-y-3">
               <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                 <div className="text-purple-400 text-[10px] uppercase font-bold tracking-wider mb-2 flex items-center">
                   <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                   Visual Trends
                 </div>
                 <ul className="list-disc list-inside text-sm text-white space-y-1">
                   {trendData.visual_trends.map((t, i) => <li key={i} className="text-slate-300">{t}</li>)}
                 </ul>
               </div>

               <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                 <div className="text-green-400 text-[10px] uppercase font-bold tracking-wider mb-2 flex items-center">
                   <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" /></svg>
                   Top Keywords
                 </div>
                 <div className="flex flex-wrap gap-2">
                   {trendData.content_hooks.map((k, i) => (
                     <span key={i} className="bg-slate-900 text-green-300 text-xs px-2 py-1 rounded border border-slate-600">{k}</span>
                   ))}
                 </div>
               </div>

               <div className="bg-slate-800 p-4 rounded-xl border border-red-900/50">
                 <div className="text-red-400 text-[10px] uppercase font-bold tracking-wider mb-2 flex items-center">
                   <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                   Avoid Cliches
                 </div>
                 <ul className="text-sm text-slate-400 space-y-1">
                   {trendData.cliches_to_avoid.map((c, i) => <li key={i}>• {c}</li>)}
                 </ul>
               </div>
             </div>
           ) : (
             <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 flex items-center justify-center h-full">
               <p className="text-gray-500 text-sm">Analyzing Market Trends...</p>
             </div>
           )}
        </div>
      </div>

      <div className="pt-8 flex justify-between border-t border-slate-800">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-slate-800 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={isGenerating}
          className={`px-8 py-3 rounded-lg font-semibold text-white transition-all transform hover:scale-105 ${
            isGenerating ? 'bg-slate-700 cursor-not-allowed opacity-50' : 'bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-500/30'
          }`}
        >
          {isGenerating ? (
             <span className="flex items-center">
             <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
             </svg>
             Generating Strategy...
           </span>
          ) : (
            "Confirm & Generate Prompts"
          )}
        </button>
      </div>
    </div>
  );
};

export default Step2Style;