import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const ProfileCompletenessWidget = ({ 
  profileData = {},
  onImprove,
  className = ""
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const profileSections = [
    {
      key: 'basicInfo',
      label: 'Basic Information',
      icon: 'User',
      required: ['name', 'age', 'location', 'occupation'],
      weight: 25
    },
    {
      key: 'religiousInfo',
      label: 'Religious Background',
      icon: 'BookOpen',
      required: ['sect', 'religiosity', 'prayerFrequency', 'hijabPreference'],
      weight: 30
    },
    {
      key: 'familyInfo',
      label: 'Family Details',
      icon: 'Users',
      required: ['familyType', 'siblings', 'parentStatus', 'familyValues'],
      weight: 20
    },
    {
      key: 'preferences',
      label: 'Partner Preferences',
      icon: 'Heart',
      required: ['ageRange', 'locationPreference', 'educationPreference', 'occupationPreference'],
      weight: 15
    },
    {
      key: 'photos',
      label: 'Profile Photos',
      icon: 'Camera',
      required: ['profilePhoto', 'additionalPhotos'],
      weight: 10
    }
  ];

  const calculateSectionCompleteness = (section) => {
    const completedFields = section?.required?.filter(field => {
      const value = profileData?.[field];
      return value !== null && value !== undefined && value !== '';
    });
    return (completedFields?.length / section?.required?.length) * 100;
  };

  const calculateOverallCompleteness = () => {
    let totalWeightedScore = 0;
    let totalWeight = 0;

    profileSections?.forEach(section => {
      const sectionScore = calculateSectionCompleteness(section);
      totalWeightedScore += (sectionScore * section?.weight) / 100;
      totalWeight += section?.weight;
    });

    return Math.round((totalWeightedScore / totalWeight) * 100);
  };

  const overallCompleteness = calculateOverallCompleteness();

  const getCompletenessColor = (percentage) => {
    if (percentage >= 90) return 'text-success';
    if (percentage >= 70) return 'text-warning';
    return 'text-error';
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return 'bg-success';
    if (percentage >= 70) return 'bg-warning';
    return 'bg-error';
  };

  const getIncompleteSection = () => {
    return profileSections?.find(section => calculateSectionCompleteness(section) < 100);
  };

  const handleImprove = (sectionKey) => {
    onImprove?.(sectionKey);
  };

  const incompleteSection = getIncompleteSection();

  return (
    <div className={`relative ${className}`}>
      {/* Desktop Version */}
      <div className="hidden md:flex items-center space-x-3 px-4 py-2 bg-card border border-border rounded-lg shadow-islamic">
        <div className="relative">
          <div className="w-12 h-12 relative">
            <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-muted"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray={`${overallCompleteness}, 100`}
                className={getCompletenessColor(overallCompleteness)}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-xs font-semibold ${getCompletenessColor(overallCompleteness)}`}>
                {overallCompleteness}%
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-foreground">Profile Completeness</span>
            {overallCompleteness < 100 && (
              <Button
                variant="ghost"
                size="xs"
                onClick={() => handleImprove(incompleteSection?.key)}
                className="text-primary hover:text-primary-foreground hover:bg-primary"
              >
                Improve
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            {overallCompleteness === 100 
              ? 'Your profile is complete!' 
              : `Complete your ${incompleteSection?.label?.toLowerCase()} to improve visibility`
            }
          </p>
        </div>
      </div>
      {/* Mobile Version */}
      <div className="md:hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-3 px-3 py-2 bg-card border border-border rounded-lg shadow-islamic w-full"
        >
          <div className="relative">
            <div className="w-10 h-10 relative">
              <svg className="w-10 h-10 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-muted"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={`${overallCompleteness}, 100`}
                  className={getCompletenessColor(overallCompleteness)}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-xs font-semibold ${getCompletenessColor(overallCompleteness)}`}>
                  {overallCompleteness}%
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 text-left">
            <span className="text-sm font-medium text-foreground block">Profile Complete</span>
            <span className="text-xs text-muted-foreground">
              {overallCompleteness === 100 ? 'All done!' : 'Tap to improve'}
            </span>
          </div>
          
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="text-muted-foreground" 
          />
        </button>

        {isExpanded && (
          <div className="mt-2 p-4 bg-card border border-border rounded-lg shadow-islamic animate-slide-in">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Profile Sections</h4>
                <div className="space-y-3">
                  {profileSections?.map((section) => {
                    const sectionCompleteness = calculateSectionCompleteness(section);
                    return (
                      <div key={section?.key} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Icon name={section?.icon} size={14} className="text-muted-foreground" />
                            <span className="text-xs font-medium text-foreground">
                              {section?.label}
                            </span>
                          </div>
                          <span className={`text-xs font-medium ${getCompletenessColor(sectionCompleteness)}`}>
                            {Math.round(sectionCompleteness)}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-300 ${getProgressColor(sectionCompleteness)}`}
                            style={{ width: `${sectionCompleteness}%` }}
                          />
                        </div>
                        {sectionCompleteness < 100 && (
                          <Button
                            variant="ghost"
                            size="xs"
                            onClick={() => handleImprove(section?.key)}
                            className="text-primary hover:text-primary-foreground hover:bg-primary w-full"
                          >
                            Complete {section?.label}
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {overallCompleteness < 100 && (
                <div className="pt-3 border-t border-border">
                  <div className="flex items-start space-x-2 p-3 bg-primary/5 border border-primary/20 rounded-md">
                    <Icon name="Lightbulb" size={16} className="text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Improve Your Visibility</p>
                      <p className="text-xs text-muted-foreground">
                        Complete profiles receive 3x more views and matches. Focus on your {incompleteSection?.label?.toLowerCase()} next.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {overallCompleteness === 100 && (
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center space-x-2 p-3 bg-success/5 border border-success/20 rounded-md">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Profile Complete!</p>
                      <p className="text-xs text-muted-foreground">
                        Your profile is now optimized for maximum visibility and matches.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileCompletenessWidget;