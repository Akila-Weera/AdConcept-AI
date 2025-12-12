import React from 'react';
import { GeneratedAsset } from '../types';

interface Props {
  images: GeneratedAsset[];
  onRestart: () => void;
}

const Step4Results: React.FC<Props> = ({ images, onRestart }) => {
  
  const handleDownloadAll = () => {
    images.forEach((asset, index) => {
      if (asset.imageUrl && !asset.error && !asset.isLoading) {
        const link = document.createElement('a');
        link.href = asset.imageUrl;
        link.download = `ad-concept-${index + 1}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-20">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Agent C: Production Complete</h2>
        <p className="text-gray-400">Here are your finalized social media ad creatives.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {images.map((asset, index) => (
          <div key={asset.id} className="bg-white rounded-xl overflow-hidden shadow-2xl mx-auto max-w-sm w-full flex flex-col">
            {/* Social Post Mockup Header */}
            <div className="p-3 flex items-center space-x-3 border-b border-gray-100">
               <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-500 to-purple-600"></div>
               <div>
                 <p className="text-xs font-bold text-gray-900">Your Brand</p>
                 <p className="text-[10px] text-gray-500">Sponsored</p>
               </div>
               <div className="flex-grow"></div>
               <div className="text-gray-400">•••</div>
            </div>

            {/* Image Area */}
            <div className="relative aspect-[3/4] bg-gray-100">
              {asset.isLoading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-500 mb-3"></div>
                  <p className="text-xs text-gray-500 font-medium animate-pulse">Rendering Ad...</p>
                </div>
              ) : asset.error ? (
                 <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                   <p className="text-xs text-red-500">{asset.error}</p>
                 </div>
              ) : (
                <img src={asset.imageUrl} alt="Ad Creative" className="w-full h-full object-cover" />
              )}
            </div>

            {/* Action Bar */}
            <div className="px-3 py-2 flex justify-between items-center bg-gray-50/50">
               <div className="text-xs font-bold text-brand-700 bg-brand-50 px-2 py-1 rounded border border-brand-100 uppercase tracking-wide">
                 Learn More
               </div>
               <div className="flex space-x-3 text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>
               </div>
            </div>

            {/* Copy Section */}
            <div className="p-4 space-y-2 bg-white flex-grow">
               <h3 className="font-bold text-gray-900 leading-tight">{asset.adCopy.headline}</h3>
               <p className="text-sm text-gray-600 leading-relaxed">
                 {asset.adCopy.caption} <br/>
                 <span className="text-brand-600 font-medium mt-1 inline-block">
                   {asset.adCopy.hashtags.map(t => t.startsWith('#') ? t : `#${t}`).join(' ')}
                 </span>
               </p>
            </div>

            {/* Asset Actions */}
            <div className="border-t border-gray-100 p-3 bg-gray-50 flex justify-between items-center">
              <span className="text-[10px] text-gray-400 font-mono">ID: {asset.id.slice(0,6)}</span>
              {asset.imageUrl && (
                 <a 
                   href={asset.imageUrl} 
                   download={`ad-${index+1}.png`} 
                   className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center"
                 >
                   Download Image
                   <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                 </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-8">
        <button
          onClick={handleDownloadAll}
          className="px-6 py-3 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-medium transition-colors border border-slate-600 w-full sm:w-auto"
        >
          Download All Images
        </button>
        <button
          onClick={onRestart}
          className="px-8 py-3 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold transition-colors shadow-lg shadow-brand-500/30 w-full sm:w-auto"
        >
          Start New Campaign
        </button>
      </div>
    </div>
  );
};

export default Step4Results;
