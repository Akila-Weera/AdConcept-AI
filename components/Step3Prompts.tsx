import React from 'react';
import { CreativeConcept } from '../types';

interface Props {
  concepts: CreativeConcept[];
  setConcepts: (concepts: CreativeConcept[]) => void;
  onNext: () => void;
  onBack: () => void;
  isGeneratingImages: boolean;
}

const Step3Prompts: React.FC<Props> = ({
  concepts,
  setConcepts,
  onNext,
  onBack,
  isGeneratingImages
}) => {

  const handleUpdate = (index: number, field: keyof CreativeConcept | 'headline' | 'caption', value: string) => {
    const newConcepts = [...concepts];
    if (field === 'imagePrompt') {
      newConcepts[index].imagePrompt = value;
    } else if (field === 'headline') {
      newConcepts[index].adCopy.headline = value;
    } else if (field === 'caption') {
      newConcepts[index].adCopy.caption = value;
    }
    setConcepts(newConcepts);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-20">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Agent B: Campaign Strategy</h2>
        <p className="text-gray-400">Review the visual prompts and ad copy. Edit them to perfection before production.</p>
      </div>

      <div className="space-y-8">
        {concepts.map((concept, index) => (
          <div key={index} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-xl">
            {/* Header */}
            <div className="bg-slate-900/50 px-6 py-3 border-b border-slate-700 flex justify-between items-center">
               <span className="text-brand-400 font-bold tracking-wider text-sm uppercase">Ad Concept {index + 1}</span>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left: Visuals */}
              <div className="space-y-3">
                 <label className="block text-xs font-bold text-gray-500 uppercase">Visual Prompt (For AI)</label>
                 <textarea
                  value={concept.imagePrompt}
                  onChange={(e) => handleUpdate(index, 'imagePrompt', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-gray-300 focus:ring-1 focus:ring-brand-500 outline-none h-48 resize-none text-sm leading-relaxed font-mono"
                />
              </div>

              {/* Right: Ad Copy */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase">Headline (Hook)</label>
                  <input
                    type="text"
                    value={concept.adCopy.headline}
                    onChange={(e) => handleUpdate(index, 'headline', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white font-bold text-lg focus:ring-1 focus:ring-brand-500 outline-none"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase">Caption / Body Copy</label>
                  <textarea
                    value={concept.adCopy.caption}
                    onChange={(e) => handleUpdate(index, 'caption', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-gray-300 focus:ring-1 focus:ring-brand-500 outline-none h-24 resize-none text-sm leading-relaxed"
                  />
                </div>

                <div className="pt-2">
                   <span className="text-xs text-brand-500 font-mono">
                     {concept.adCopy.hashtags.map(t => t.startsWith('#') ? t : `#${t}`).join(' ')}
                   </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 p-4 z-40">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <button
            onClick={onBack}
            className="px-6 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Back
          </button>
          <button
            onClick={onNext}
            disabled={isGeneratingImages}
            className={`px-8 py-3 rounded-lg font-semibold text-white transition-all transform hover:scale-105 flex items-center shadow-lg ${
              isGeneratingImages ? 'bg-slate-700 cursor-not-allowed opacity-50' : 'bg-brand-600 hover:bg-brand-500 shadow-brand-500/30'
            }`}
          >
            {isGeneratingImages ? (
              <>
               <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
               Producing Assets...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Generate Ads
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step3Prompts;
