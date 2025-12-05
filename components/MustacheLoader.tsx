
import React from 'react';

const MustacheLoader: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-[#F4F5F7] z-50 flex flex-col items-center justify-center">
      <div className="w-48 h-48 relative">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Face Background */}
          <circle cx="100" cy="100" r="80" fill="#FFE0BD" stroke="#333" strokeWidth="4" />
          
          {/* Eyes */}
          <circle cx="70" cy="85" r="8" fill="#333">
             <animate attributeName="cy" values="85;82;85" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="130" cy="85" r="8" fill="#333">
             <animate attributeName="cy" values="85;82;85" dur="2s" repeatCount="indefinite" />
          </circle>
          
          {/* Monocle (Classy Touch) */}
          <circle cx="130" cy="85" r="18" fill="none" stroke="#333" strokeWidth="2" opacity="0.6" />
          <path d="M148 85 L160 120" stroke="#333" strokeWidth="1" />

          {/* Nose */}
          <path d="M100 85 L90 110 L110 110" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />

          {/* The Mustache */}
          <g transform="translate(100, 125)">
             {/* Left handlebar */}
            <path d="M0 0 C-20 -10, -50 10, -60 -10" fill="none" stroke="#333" strokeWidth="6" strokeLinecap="round">
                <animateTransform 
                    attributeName="transform" 
                    type="rotate" 
                    values="0 0 0; -10 -60 0; 0 0 0" 
                    dur="1.5s" 
                    repeatCount="indefinite"
                    calcMode="spline" 
                    keySplines="0.4 0 0.2 1; 0.4 0 0.2 1"
                />
            </path>
            {/* Right handlebar */}
            <path d="M0 0 C20 -10, 50 10, 60 -10" fill="none" stroke="#333" strokeWidth="6" strokeLinecap="round">
                <animateTransform 
                    attributeName="transform" 
                    type="rotate" 
                    values="0 0 0; 10 60 0; 0 0 0" 
                    dur="1.5s" 
                    repeatCount="indefinite"
                    calcMode="spline" 
                    keySplines="0.4 0 0.2 1; 0.4 0 0.2 1"
                />
            </path>
          </g>

          {/* Mouth (Hidden mostly by mustache but visible below) */}
          <path d="M90 135 Q100 145 110 135" fill="none" stroke="#333" strokeWidth="2" />

          {/* Hat */}
          <rect x="50" y="30" width="100" height="40" fill="#333" />
          <rect x="30" y="60" width="140" height="10" fill="#333" />
        </svg>
      </div>
      <h2 className="mt-8 text-xl font-bold text-gray-700 tracking-wider">LOADING...</h2>
      <p className="text-gray-500 text-sm mt-2 italic">Preparing your finances...</p>
      
      <style>{`
        @keyframes twirl {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(15deg); }
        }
      `}</style>
    </div>
  );
};

export default MustacheLoader;
