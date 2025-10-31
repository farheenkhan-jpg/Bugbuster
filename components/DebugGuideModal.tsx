import React from 'react';
import { CpuIcon, PlayCircleIcon } from './icons/Icons';
import type { VideoSuggestion } from '../types';

interface VideoGuideModalProps {
  videos: VideoSuggestion[];
  isLoading: boolean;
  onClose: () => void;
}

export const VideoGuideModal: React.FC<VideoGuideModalProps> = ({ videos, isLoading, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 text-gray-200 rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col border border-teal-900/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-teal-900/50 flex-shrink-0">
          <h2 className="text-xl font-bold text-teal-400 flex items-center"><PlayCircleIcon className="w-6 h-6 mr-3"/>Educational Videos</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto flex-grow min-h-0">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full">
              <CpuIcon className="w-12 h-12 text-teal-500 animate-pulse mb-4" />
              <p className="text-gray-400">Searching for relevant educational videos...</p>
            </div>
          ) : (
             <div className="space-y-4">
               {videos && videos.length > 0 ? (
                 videos.map((video, index) => (
                   <div key={index} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 animate-[fadeIn_0.5s_ease-in-out]">
                     <div className="flex justify-between items-start gap-4">
                       <div className="flex-grow">
                         <h3 className="font-semibold text-white">{video.title}</h3>
                         <p className="text-sm text-gray-400 mt-1">{video.description}</p>
                       </div>
                       {video.searchQuery && (
                         <a 
                           href={`https://www.youtube.com/results?search_query=${encodeURIComponent(video.searchQuery)}`}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-500 transition-colors flex-shrink-0"
                         >
                           Search
                         </a>
                       )}
                     </div>
                   </div>
                 ))
               ) : (
                 <p className="text-gray-400 text-center py-8">No videos found for this code.</p>
               )}
             </div>
          )}
        </div>
        <div className="p-4 border-t border-teal-900/50 text-right flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-500 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);
