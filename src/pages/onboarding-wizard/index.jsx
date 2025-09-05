import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressIndicator from './components/ProgressIndicator';
import PersonalDetailsStep from './components/PersonalDetailsStep';
import ReligiousPreferencesStep from './components/ReligiousPreferencesStep';
import EducationCareerStep from './components/EducationCareerStep';
import ExpectationsStep from './components/ExpectationsStep';
import PhotoUploadStep from './components/PhotoUploadStep';
import NavigationControls from './components/NavigationControls';
import CompletionSummary from './components/CompletionSummary';
import Icon from '../../components/AppIcon';

const OnboardingWizard = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Details
    displayName: '',
    gender: '',
    age: '',
    maritalStatus: '',
    dependents: '',
    location: '',
    languages: [],
    
    // Religious Preferences
    religiosity: '',
    sect: '',
    madhhab: '',
    prayerFrequency: '',
    hijabPreference: '',
    guardianInvolvement: '',
    halalPractices: [],
    
    // Education & Career
    educationLevel: '',
    fieldOfStudy: '',
    institution: '',
    occupationCategory: '',
    jobTitle: '',
    company: '',
    workArrangement: '',
    incomeRange: '',
    careerGoals: '',
    workLifeBalance: '',
    
    // Expectations
    marriageGoals: [],
    marriageTimeline: '',
    livingArrangement: '',
    childrenExpectation: '',
    communicationStyle: '',
    spouseQualities: '',
    familyValues: '',
    dealBreakers: [],
    
    // Photos
    photos: [],
    photoPrivacySettings: {
      profilePhotoVisible: true,
      blurForBasicMembers: false,
      requireGuardianApproval: false
    }
  });
  
  const [errors, setErrors] = useState({});

  const totalSteps = 6; // Including summary step
  const stepLabels = [
    'Personal Details',
    'Religious Background', 
    'Education & Career',
    'Marriage Expectations',
    'Profile Photos',
    'Review & Complete'
  ];

  // Load saved data on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('onboarding_progress');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setFormData(prev => ({ ...prev, ...parsedData }));
      } catch (error) {
        console.error('Error loading saved progress:', error);
      }
    }
  }, []);

  // Save progress whenever formData changes
  useEffect(() => {
    localStorage.setItem('onboarding_progress', JSON.stringify(formData));
  }, [formData]);

  const updateFormData = (updates) => {
    setFormData(prev => ({ ...prev, ...updates }));
    // Clear related errors when data is updated
    const updatedFields = Object.keys(updates);
    setErrors(prev => {
      const newErrors = { ...prev };
      updatedFields?.forEach(field => {
        delete newErrors?.[field];
      });
      return newErrors;
    });
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1: // Personal Details
        if (!formData?.displayName?.trim()) newErrors.displayName = 'Display name is required';
        if (!formData?.gender) newErrors.gender = 'Gender is required';
        if (!formData?.age) newErrors.age = 'Age is required';
        else if (formData?.age < 18 || formData?.age > 80) newErrors.age = 'Age must be between 18 and 80';
        if (!formData?.maritalStatus) newErrors.maritalStatus = 'Marital status is required';
        if (!formData?.dependents) newErrors.dependents = 'Please specify children/dependents';
        if (!formData?.location?.trim()) newErrors.location = 'Location is required';
        if (!formData?.languages || formData?.languages?.length === 0) {
          newErrors.languages = 'Please select at least one language';
        }
        break;

      case 2: // Religious Preferences
        if (!formData?.religiosity) newErrors.religiosity = 'Religiosity level is required';
        if (!formData?.sect) newErrors.sect = 'Sect preference is required';
        if (!formData?.prayerFrequency) newErrors.prayerFrequency = 'Prayer frequency is required';
        if (!formData?.guardianInvolvement) newErrors.guardianInvolvement = 'Guardian involvement preference is required';
        if (!formData?.halalPractices || formData?.halalPractices?.length === 0) {
          newErrors.halalPractices = 'Please select at least one halal practice';
        }
        break;

      case 3: // Education & Career
        if (!formData?.educationLevel) newErrors.educationLevel = 'Education level is required';
        if (!formData?.occupationCategory) newErrors.occupationCategory = 'Occupation category is required';
        if (!formData?.workArrangement) newErrors.workArrangement = 'Work arrangement is required';
        break;

      case 4: // Expectations
        if (!formData?.marriageGoals || formData?.marriageGoals?.length === 0) {
          newErrors.marriageGoals = 'Please select at least one marriage goal';
        }
        if (!formData?.marriageTimeline) newErrors.marriageTimeline = 'Marriage timeline is required';
        if (!formData?.livingArrangement) newErrors.livingArrangement = 'Living arrangement preference is required';
        if (!formData?.childrenExpectation) newErrors.childrenExpectation = 'Children expectation is required';
        if (!formData?.communicationStyle) newErrors.communicationStyle = 'Communication style is required';
        break;

      case 5: // Photos
        if (!formData?.photos || formData?.photos?.length === 0) {
          newErrors.photos = 'Please upload at least one photo';
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(prev => prev + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStepEdit = (step) => {
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    try {
      // Simulate API call to submit profile
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear saved progress
      localStorage.removeItem('onboarding_progress');
      
      // Navigate to dashboard with success message
      navigate('/user-dashboard', { 
        state: { 
          message: 'Profile created successfully! Welcome to FADDL MATCH.',
          type: 'success'
        }
      });
    } catch (error) {
      console.error('Error submitting profile:', error);
      setErrors({ submit: 'Failed to submit profile. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalDetailsStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 2:
        return (
          <ReligiousPreferencesStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 3:
        return (
          <EducationCareerStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 4:
        return (
          <ExpectationsStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 5:
        return (
          <PhotoUploadStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 6:
        return (
          <CompletionSummary
            formData={formData}
            onEdit={handleStepEdit}
            onComplete={handleSubmit}
          />
        );
      default:
        return null;
    }
  };

  const canProceed = useMemo(() => {
    if (currentStep === 6) return true; // Summary step
    
    // Don't validate during render, just check if current step has valid data
    const checkCurrentStepValidity = () => {
      switch (currentStep) {
        case 1: // Personal Details
          return (
            formData?.displayName?.trim() &&
            formData?.gender &&
            formData?.age &&
            formData?.age >= 18 &&
            formData?.age <= 80 &&
            formData?.maritalStatus &&
            formData?.dependents &&
            formData?.location?.trim() &&
            formData?.languages?.length > 0
          );

        case 2: // Religious Preferences
          return (
            formData?.religiosity &&
            formData?.sect &&
            formData?.prayerFrequency &&
            formData?.guardianInvolvement &&
            formData?.halalPractices?.length > 0
          );

        case 3: // Education & Career
          return (
            formData?.educationLevel &&
            formData?.occupationCategory &&
            formData?.workArrangement
          );

        case 4: // Expectations
          return (
            formData?.marriageGoals?.length > 0 &&
            formData?.marriageTimeline &&
            formData?.livingArrangement &&
            formData?.childrenExpectation &&
            formData?.communicationStyle
          );

        case 5: // Photos
          return formData?.photos?.length > 0;

        default:
          return false;
      }
    };

    return checkCurrentStepValidity();
  }, [currentStep, formData]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Heart" size={20} color="white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">FADDL MATCH</h1>
              <p className="text-xs text-muted-foreground">Complete Your Profile</p>
            </div>
          </div>
        </div>
      </div>
      {/* Progress Indicator */}
      <ProgressIndicator
        currentStep={currentStep}
        totalSteps={totalSteps}
        stepLabels={stepLabels}
      />
      {/* Main Content */}
      <div className="flex-1">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 py-8">
          {renderCurrentStep()}
          
          {/* Error Display */}
          {errors?.submit && (
            <div className="mt-6 p-4 bg-error/5 border border-error/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} className="text-error" />
                <p className="text-sm text-error">{errors?.submit}</p>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Navigation Controls */}
      {currentStep < 6 && (
        <NavigationControls
          currentStep={currentStep}
          totalSteps={totalSteps}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          canProceed={canProceed}
        />
      )}
      {/* Mobile Floating Action */}
      <div className="md:hidden fixed bottom-4 right-4 z-50">
        <div className="bg-card border border-border rounded-full p-3 shadow-islamic-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-foreground">
              Step {currentStep}/{totalSteps}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingWizard;