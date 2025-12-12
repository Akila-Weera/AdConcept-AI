import React, { useRef } from 'react';
import { CampaignType, Niche, AspectRatio } from '../types';

interface Props {
  campaignType: CampaignType;
  setCampaignType: (t: CampaignType) => void;
  niche: Niche;
  setNiche: (n: Niche) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (ar: AspectRatio) => void;
  variantCount: number;
  setVariantCount: (n: number) => void;
  styleReferenceImage: string | null;
  setStyleReferenceImage: (s: string) => void;
  subjectReferenceImage: string | null;
  setSubjectReferenceImage: (s: string) => void;
  
  campaignObjective: string;
  setCampaignObjective: (s: string) => void;
  keyMessage: string;
  setKeyMessage: (s: string) => void;

  onNext: () => void;
  isAnalyzing: boolean;
}

const Step1Inputs: React.FC<Props> = ({
  campaignType,
  setCampaignType,
  niche,
  setNiche,
  aspectRatio,
  setAspectRatio,
  variantCount,
  setVariantCount,
  styleReferenceImage,
  setStyleReferenceImage,
  subjectReferenceImage,
  setSubjectReferenceImage,
  campaignObjective,
  setCampaignObjective,
  keyMessage,
  setKeyMessage,
  onNext,
  isAnalyzing
}) => {
  const styleInputRef = useRef<HTMLInputElement>(null);
  const subjectInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (s: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setter(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const isFormValid = styleReferenceImage && campaignObjective.length > 3 && keyMessage.length > 3;

  const renderUploadBox = (
    label: string, 
    subLabel: string,
    image: string | null, 
    setter: (s: string) => void, 
    inputRef: React.RefObject<HTMLInputElement | null>
  ) => (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-300">{label}</label>
      <div 
        className={`border-2 border-dashed rounded-xl p-4 text-center transition-colors cursor-pointer relative h-48 flex items-center justify-center ${
          image ? 'border-brand-500 bg-slate-900' : 'border-slate-700 hover:border-brand-500 bg-slate-900/50'
        }`}
        onClick={() => inputRef.current?.click()}
      >
        {image ? (
          <div className="relative h-full w-full flex justify-center items-center">
            <img src={image} alt="Reference" className="max-h-full max-w-full rounded shadow-lg object-contain" />
            <button 
              onClick={(e) => { e.stopPropagation(); setter(''); }}
              className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full text-xs z-10"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        ) : (
          <div className="text-gray-400 p-2">
            <svg className="w-8 h-8 mx-auto mb-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm font-medium">Upload Image</p>
            <p className="text-xs text-gray-500 mt-1">{subLabel}</p>
          </div>
        )}
        <input 
          type="file" 
          ref={inputRef} 
          onChange={(e) => handleFileChange(e, setter)} 
          className="hidden" 
          accept="image/*"
        />
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      
      {/* Configuration */}
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Industry / Niche</label>
            <select
              value={niche}
              onChange={(e) => setNiche(e.target.value as Niche)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
            >
              {Object.values(Niche).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Campaign Format</label>
            <select
              value={campaignType}
              onChange={(e) => setCampaignType(e.target.value as CampaignType)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
            >
              {Object.values(CampaignType).map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-700/50">
           <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Aspect Ratio</label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option value="1:1">1:1 (Square)</option>
              <option value="3:4">3:4 (Portrait)</option>
              <option value="4:3">4:3 (Landscape)</option>
              <option value="9:16">9:16 (Story/Reel)</option>
              <option value="16:9">16:9 (Video/Web)</option>
            </select>
          </div>

          {campaignType === CampaignType.STATIC && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Number of Variants</label>
              <select
                value={variantCount}
                onChange={(e) => setVariantCount(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
              >
                <option value={1}>1 Variant</option>
                <option value={2}>2 Variants</option>
                <option value={3}>3 Variants</option>
                <option value={4}>4 Variants</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Image References */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {renderUploadBox(
          "1. Design Reference (Mandatory)", 
          "The AI will clone lighting & composition from this.", 
          styleReferenceImage, 
          setStyleReferenceImage, 
          styleInputRef
        )}
        {renderUploadBox(
          "2. Subject Reference (Optional)", 
          "The AI will use this person/product in the ad.", 
          subjectReferenceImage, 
          setSubjectReferenceImage, 
          subjectInputRef
        )}
      </div>

      {/* Campaign Details - Replaced Concept with Objective & Key Message */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Campaign Objective</label>
          <textarea
            value={campaignObjective}
            onChange={(e) => setCampaignObjective(e.target.value)}
            placeholder="e.g. Drive Website Traffic, Increase Brand Awareness, Lead Generation..."
            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-4 text-white focus:ring-2 focus:ring-brand-500 outline-none h-32 resize-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Key Message / Ad Copy</label>
          <textarea
            value={keyMessage}
            onChange={(e) => setKeyMessage(e.target.value)}
            placeholder="e.g. 'Get 50% off your first consultation', 'The fastest way to secure your visa', 'Transform your business today'..."
            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-4 text-white focus:ring-2 focus:ring-brand-500 outline-none h-32 resize-none"
          />
        </div>
      </div>

      <div className="pt-4 flex justify-end">
        <button
          onClick={onNext}
          disabled={!isFormValid || isAnalyzing}
          className={`px-8 py-3 rounded-lg font-semibold text-white transition-all transform hover:scale-105 ${
            !isFormValid || isAnalyzing ? 'bg-slate-700 cursor-not-allowed opacity-50' : 'bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-500/30'
          }`}
        >
          {isAnalyzing ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing References...
            </span>
          ) : (
            "Analyze References & Continue"
          )}
        </button>
      </div>
    </div>
  );
};

export default Step1Inputs;