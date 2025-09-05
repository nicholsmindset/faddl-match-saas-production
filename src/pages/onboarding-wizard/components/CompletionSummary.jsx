import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CompletionSummary = ({ formData, onEdit, onComplete }) => {
  const getSectionCompleteness = () => {
    const sections = [
      {
        name: 'Personal Details',
        fields: ['displayName', 'gender', 'age', 'maritalStatus', 'location'],
        icon: 'User'
      },
      {
        name: 'Religious Background',
        fields: ['religiosity', 'sect', 'prayerFrequency', 'halalPractices'],
        icon: 'BookOpen'
      },
      {
        name: 'Education & Career',
        fields: ['educationLevel', 'occupationCategory', 'workArrangement'],
        icon: 'GraduationCap'
      },
      {
        name: 'Marriage Expectations',
        fields: ['marriageGoals', 'marriageTimeline', 'childrenExpectation'],
        icon: 'Heart'
      },
      {
        name: 'Profile Photos',
        fields: ['photos'],
        icon: 'Camera'
      }
    ];

    return sections?.map(section => {
      const completedFields = section?.fields?.filter(field => {
        const value = formData?.[field];
        if (field === 'photos') {
          return value && value?.length > 0;
        }
        if (Array.isArray(value)) {
          return value?.length > 0;
        }
        return value !== null && value !== undefined && value !== '';
      });

      return {
        ...section,
        completeness: (completedFields?.length / section?.fields?.length) * 100,
        completedFields: completedFields?.length,
        totalFields: section?.fields?.length
      };
    });
  };

  const sections = getSectionCompleteness();
  const overallCompleteness = Math.round(
    sections?.reduce((sum, section) => sum + section?.completeness, 0) / sections?.length
  );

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

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="CheckCircle" size={32} className="text-primary" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Profile Summary
        </h2>
        <p className="text-muted-foreground">
          Review your profile completeness before finishing setup
        </p>
      </div>
      {/* Overall Completeness */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-16 h-16 relative">
              <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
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
                <span className={`text-lg font-bold ${getCompletenessColor(overallCompleteness)}`}>
                  {overallCompleteness}%
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              Profile Completeness
            </h3>
            <p className="text-sm text-muted-foreground">
              {overallCompleteness >= 90 
                ? "Excellent! Your profile is comprehensive and ready to attract quality matches."
                : overallCompleteness >= 70
                  ? "Good progress! Consider completing remaining sections for better visibility."
                  : "Complete more sections to improve your profile's attractiveness to potential matches."
              }
            </p>
          </div>
        </div>
      </div>
      {/* Section Breakdown */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Section Details</h3>
        
        {sections?.map((section, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-muted rounded-md flex items-center justify-center">
                  <Icon name={section?.icon} size={16} className="text-muted-foreground" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground">{section?.name}</h4>
                  <p className="text-xs text-muted-foreground">
                    {section?.completedFields} of {section?.totalFields} fields completed
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className={`text-sm font-medium ${getCompletenessColor(section?.completeness)}`}>
                  {Math.round(section?.completeness)}%
                </span>
                {section?.completeness < 100 && (
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => onEdit(index + 1)}
                    iconName="Edit"
                    iconSize={12}
                  >
                    Edit
                  </Button>
                )}
              </div>
            </div>
            
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${getProgressColor(section?.completeness)}`}
                style={{ width: `${section?.completeness}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      {/* Profile Highlights */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
        <h4 className="text-sm font-medium text-foreground mb-3 flex items-center">
          <Icon name="Star" size={16} className="text-primary mr-2" />
          Profile Highlights
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {formData?.displayName && (
            <div className="flex items-center space-x-2">
              <Icon name="User" size={12} className="text-primary" />
              <span className="text-foreground">{formData?.displayName}</span>
            </div>
          )}
          {formData?.age && (
            <div className="flex items-center space-x-2">
              <Icon name="Calendar" size={12} className="text-primary" />
              <span className="text-foreground">{formData?.age} years old</span>
            </div>
          )}
          {formData?.location && (
            <div className="flex items-center space-x-2">
              <Icon name="MapPin" size={12} className="text-primary" />
              <span className="text-foreground">{formData?.location}</span>
            </div>
          )}
          {formData?.religiosity && (
            <div className="flex items-center space-x-2">
              <Icon name="BookOpen" size={12} className="text-primary" />
              <span className="text-foreground capitalize">{formData?.religiosity}</span>
            </div>
          )}
          {formData?.educationLevel && (
            <div className="flex items-center space-x-2">
              <Icon name="GraduationCap" size={12} className="text-primary" />
              <span className="text-foreground">{formData?.educationLevel}</span>
            </div>
          )}
          {formData?.photos && formData?.photos?.length > 0 && (
            <div className="flex items-center space-x-2">
              <Icon name="Camera" size={12} className="text-primary" />
              <span className="text-foreground">{formData?.photos?.length} photos uploaded</span>
            </div>
          )}
        </div>
      </div>
      {/* Next Steps */}
      <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
        <h4 className="text-sm font-medium text-foreground mb-2 flex items-center">
          <Icon name="ArrowRight" size={16} className="text-accent mr-2" />
          What happens next?
        </h4>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Your profile will be reviewed by our team (usually within 24 hours)</li>
          <li>• You'll receive an email confirmation once approved</li>
          <li>• You can start browsing and connecting with compatible matches</li>
          <li>• Consider upgrading to Premium for enhanced features</li>
        </ul>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={() => onEdit(1)}
          iconName="Edit"
          iconPosition="left"
          iconSize={16}
          fullWidth
        >
          Review & Edit Profile
        </Button>
        <Button
          variant="default"
          onClick={onComplete}
          iconName="Check"
          iconPosition="right"
          iconSize={16}
          fullWidth
        >
          Complete & Submit Profile
        </Button>
      </div>
    </div>
  );
};

export default CompletionSummary;