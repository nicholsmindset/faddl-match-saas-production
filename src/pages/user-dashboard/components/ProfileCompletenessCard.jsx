import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProfileCompletenessCard = ({ profileData, onImprove }) => {
  const navigate = useNavigate();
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
    navigate('/onboarding-wizard', { state: { section: sectionKey } });
    onImprove?.(sectionKey);
  };

  const incompleteSection = getIncompleteSection();

  return (
    <div className="bg-card border border-border rounded-lg shadow-islamic p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Profile Completeness</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
          iconSize={16}
        >
          {isExpanded ? 'Less' : 'Details'}
        </Button>
      </div>
      {/* Circular Progress */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <div className="w-32 h-32 relative">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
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
              <div className="text-center">
                <span className={`text-2xl font-bold ${getCompletenessColor(overallCompleteness)}`}>
                  {overallCompleteness}%
                </span>
                <p className="text-xs text-muted-foreground">Complete</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Status Message */}
      <div className="text-center mb-6">
        {overallCompleteness === 100 ? (
          <div className="flex items-center justify-center space-x-2 p-3 bg-success/10 border border-success/20 rounded-lg">
            <Icon name="CheckCircle" size={20} className="text-success" />
            <p className="text-sm font-medium text-foreground">Profile Complete!</p>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2 p-3 bg-primary/10 border border-primary/20 rounded-lg">
            <Icon name="AlertCircle" size={20} className="text-primary" />
            <div className="text-left">
              <p className="text-sm font-medium text-foreground">
                Complete your {incompleteSection?.label?.toLowerCase()}
              </p>
              <p className="text-xs text-muted-foreground">
                Complete profiles receive 3x more views and matches
              </p>
            </div>
          </div>
        )}
      </div>
      {/* Action Button */}
      {overallCompleteness < 100 && (
        <div className="mb-6">
          <Button
            variant="default"
            fullWidth
            onClick={() => handleImprove(incompleteSection?.key)}
            iconName="Edit"
            iconPosition="left"
            iconSize={16}
          >
            Complete Profile
          </Button>
        </div>
      )}
      {/* Detailed Sections */}
      {isExpanded && (
        <div className="space-y-4 pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Section Details</h4>
          {profileSections?.map((section) => {
            const sectionCompleteness = calculateSectionCompleteness(section);
            return (
              <div key={section?.key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name={section?.icon} size={16} className="text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      {section?.label}
                    </span>
                  </div>
                  <span className={`text-sm font-medium ${getCompletenessColor(sectionCompleteness)}`}>
                    {Math.round(sectionCompleteness)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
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
                    className="text-primary hover:text-primary-foreground hover:bg-primary"
                  >
                    Complete {section?.label}
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProfileCompletenessCard;