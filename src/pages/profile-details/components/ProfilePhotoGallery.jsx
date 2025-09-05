import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ProfilePhotoGallery = ({ photos = [], membershipTier, isBlurred = false }) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handlePrevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev === 0 ? photos?.length - 1 : prev - 1));
  };

  const handleNextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev === photos?.length - 1 ? 0 : prev + 1));
  };

  const openFullscreen = () => {
    if (membershipTier === 'premium' || membershipTier === 'elite') {
      setIsFullscreen(true);
    }
  };

  const closeFullscreen = () => {
    setIsFullscreen(false);
  };

  if (!photos || photos?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <Icon name="User" size={48} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No photos available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        {/* Main Photo Display */}
        <div className="relative aspect-square">
          <div 
            className={`relative w-full h-full cursor-pointer ${isBlurred ? 'filter blur-md' : ''}`}
            onClick={openFullscreen}
          >
            <Image
              src={photos?.[currentPhotoIndex]?.url || photos?.[currentPhotoIndex]}
              alt={`Profile photo ${currentPhotoIndex + 1}`}
              className="w-full h-full object-cover"
            />
            
            {/* Blur Overlay for Basic Members */}
            {isBlurred && (
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="bg-card/90 backdrop-blur-sm rounded-lg p-4 text-center">
                  <Icon name="Crown" size={24} className="text-accent mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Premium Feature</p>
                  <p className="text-xs text-muted-foreground">Upgrade to view clear photos</p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Arrows */}
          {photos?.length > 1 && (
            <>
              <button
                onClick={handlePrevPhoto}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-smooth"
              >
                <Icon name="ChevronLeft" size={16} />
              </button>
              <button
                onClick={handleNextPhoto}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-smooth"
              >
                <Icon name="ChevronRight" size={16} />
              </button>
            </>
          )}

          {/* Photo Counter */}
          {photos?.length > 1 && (
            <div className="absolute bottom-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
              {currentPhotoIndex + 1} / {photos?.length}
            </div>
          )}
        </div>

        {/* Thumbnail Strip */}
        {photos?.length > 1 && (
          <div className="p-3 bg-muted/30">
            <div className="flex space-x-2 overflow-x-auto">
              {photos?.map((photo, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPhotoIndex(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-smooth ${
                    index === currentPhotoIndex ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <Image
                    src={photo?.url || photo}
                    alt={`Thumbnail ${index + 1}`}
                    className={`w-full h-full object-cover ${isBlurred ? 'filter blur-sm' : ''}`}
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeFullscreen}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-smooth"
            >
              <Icon name="X" size={24} />
            </button>
            
            <div className="relative">
              <Image
                src={photos?.[currentPhotoIndex]?.url || photos?.[currentPhotoIndex]}
                alt={`Profile photo ${currentPhotoIndex + 1}`}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              
              {photos?.length > 1 && (
                <>
                  <button
                    onClick={handlePrevPhoto}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-smooth"
                  >
                    <Icon name="ChevronLeft" size={20} />
                  </button>
                  <button
                    onClick={handleNextPhoto}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-smooth"
                  >
                    <Icon name="ChevronRight" size={20} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfilePhotoGallery;