import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const PhotoUploadStep = ({ formData, updateFormData, errors }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFiles(e?.dataTransfer?.files);
    }
  };

  const handleFileInput = (e) => {
    if (e?.target?.files) {
      handleFiles(e?.target?.files);
    }
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    const validFiles = fileArray?.filter(file => {
      const isValidType = file?.type?.startsWith('image/');
      const isValidSize = file?.size <= 5 * 1024 * 1024; // 5MB limit
      return isValidType && isValidSize;
    });

    if (validFiles?.length > 0) {
      const currentPhotos = formData?.photos || [];
      const newPhotos = [...currentPhotos];
      
      validFiles?.forEach((file, index) => {
        if (newPhotos?.length < 6) { // Maximum 6 photos
          const photoId = Date.now() + index;
          setUploadProgress(prev => ({ ...prev, [photoId]: 0 }));
          
          // Simulate upload progress
          const interval = setInterval(() => {
            setUploadProgress(prev => {
              const currentProgress = prev?.[photoId] || 0;
              if (currentProgress >= 100) {
                clearInterval(interval);
                return prev;
              }
              return { ...prev, [photoId]: currentProgress + 10 };
            });
          }, 100);

          // Create mock photo object
          const reader = new FileReader();
          reader.onload = (e) => {
            const newPhoto = {
              id: photoId,
              file: file,
              url: e?.target?.result,
              isProfilePhoto: newPhotos?.length === 0, // First photo is profile photo
              isVerified: false,
              uploadedAt: new Date()?.toISOString()
            };
            
            newPhotos?.push(newPhoto);
            updateFormData({ photos: newPhotos });
          };
          reader?.readAsDataURL(file);
        }
      });
    }
  };

  const removePhoto = (photoId) => {
    const currentPhotos = formData?.photos || [];
    const updatedPhotos = currentPhotos?.filter(photo => photo?.id !== photoId);
    
    // If we removed the profile photo, make the first remaining photo the profile photo
    if (updatedPhotos?.length > 0) {
      const hasProfilePhoto = updatedPhotos?.some(photo => photo?.isProfilePhoto);
      if (!hasProfilePhoto) {
        updatedPhotos[0].isProfilePhoto = true;
      }
    }
    
    updateFormData({ photos: updatedPhotos });
    
    // Remove from upload progress
    setUploadProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress?.[photoId];
      return newProgress;
    });
  };

  const setAsProfilePhoto = (photoId) => {
    const currentPhotos = formData?.photos || [];
    const updatedPhotos = currentPhotos?.map(photo => ({
      ...photo,
      isProfilePhoto: photo?.id === photoId
    }));
    updateFormData({ photos: updatedPhotos });
  };

  const handlePrivacySettingChange = (setting, checked) => {
    const currentSettings = formData?.photoPrivacySettings || {};
    updateFormData({ 
      photoPrivacySettings: { 
        ...currentSettings, 
        [setting]: checked 
      } 
    });
  };

  const photos = formData?.photos || [];
  const profilePhoto = photos?.find(photo => photo?.isProfilePhoto);

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Profile Photos
        </h2>
        <p className="text-muted-foreground">
          Add photos that represent you well. Your profile photo will be visible to all members.
        </p>
      </div>
      {/* Upload Area */}
      <div className="space-y-6">
        <div
          className={`
            relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300
            ${dragActive 
              ? 'border-primary bg-primary/5' :'border-muted hover:border-primary/50 hover:bg-muted/50'
            }
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Camera" size={24} className="text-primary" />
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-foreground mb-2">
                Upload Your Photos
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Drag and drop photos here, or click to select files
              </p>
              <Button variant="outline" size="sm">
                Choose Files
              </Button>
            </div>
            
            <div className="text-xs text-muted-foreground">
              <p>• Maximum 6 photos</p>
              <p>• JPG, PNG formats only</p>
              <p>• Maximum 5MB per photo</p>
              <p>• Photos should be appropriate and modest</p>
            </div>
          </div>
        </div>

        {/* Photo Grid */}
        {photos?.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Your Photos</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {photos?.map((photo) => (
                <div key={photo?.id} className="relative group">
                  <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                    <img
                      src={photo?.url}
                      alt="Profile photo"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Upload Progress */}
                    {uploadProgress?.[photo?.id] !== undefined && uploadProgress?.[photo?.id] < 100 && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="text-white text-center">
                          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                          <p className="text-xs">{uploadProgress?.[photo?.id]}%</p>
                        </div>
                      </div>
                    )}
                    
                    {/* Photo Actions */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <div className="flex space-x-2">
                        {!photo?.isProfilePhoto && (
                          <Button
                            variant="secondary"
                            size="xs"
                            onClick={() => setAsProfilePhoto(photo?.id)}
                          >
                            Set as Profile
                          </Button>
                        )}
                        <Button
                          variant="destructive"
                          size="xs"
                          onClick={() => removePhoto(photo?.id)}
                          iconName="Trash2"
                          iconSize={14}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                    
                    {/* Profile Photo Badge */}
                    {photo?.isProfilePhoto && (
                      <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-md">
                        Profile Photo
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Privacy Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">Photo Privacy Settings</h3>
          
          <div className="space-y-3">
            <Checkbox
              label="Allow profile photo to be visible to all members"
              description="Your main profile photo will be shown in search results"
              checked={formData?.photoPrivacySettings?.profilePhotoVisible !== false}
              onChange={(e) => handlePrivacySettingChange('profilePhotoVisible', e?.target?.checked)}
            />
            
            <Checkbox
              label="Blur additional photos for basic members"
              description="Only premium members can see your additional photos clearly"
              checked={formData?.photoPrivacySettings?.blurForBasicMembers === true}
              onChange={(e) => handlePrivacySettingChange('blurForBasicMembers', e?.target?.checked)}
            />
            
            <Checkbox
              label="Require guardian approval for photo visibility"
              description="Your guardian must approve before photos are shown to others"
              checked={formData?.photoPrivacySettings?.requireGuardianApproval === true}
              onChange={(e) => handlePrivacySettingChange('requireGuardianApproval', e?.target?.checked)}
            />
          </div>
        </div>

        {errors?.photos && (
          <p className="text-sm text-error">{errors?.photos}</p>
        )}
      </div>
      <div className="bg-warning/5 p-4 rounded-lg border border-warning/20">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} className="text-warning flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-foreground mb-1">Photo Guidelines</h4>
            <p className="text-xs text-muted-foreground">
              Please ensure your photos are modest and appropriate according to Islamic principles. 
              Avoid photos with inappropriate clothing, mixed-gender gatherings, or non-halal activities. 
              Our team reviews all photos to maintain the respectful environment of our platform.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoUploadStep;