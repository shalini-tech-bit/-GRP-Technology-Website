import React from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  images,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex + 1) % images.length);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 text-gray-400 hover:text-white p-2 rounded-full bg-grp-black/60 border border-grp-steel"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Main Image View */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl max-h-[85vh] w-full flex items-center justify-center"
      >
        <img
          src={currentImage}
          alt="GRP Technology Solution Engineering Gallery"
          className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl border border-grp-steel/40"
        />

        {/* Navigation Buttons */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-grp-black/80 text-white hover:bg-grp-red border border-grp-steel shadow-glow-red transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-grp-black/80 text-white hover:bg-grp-red border border-grp-steel shadow-glow-red transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-grp-black/80 px-3 py-1 rounded-full text-xs text-gray-300 font-mono border border-grp-steel">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
};
