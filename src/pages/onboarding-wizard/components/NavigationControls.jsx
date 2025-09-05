import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const NavigationControls = ({ 
  currentStep, 
  totalSteps, 
  onPrevious, 
  onNext, 
  onSubmit, 
  isLoading = false,
  canProceed = true 
}) => {
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="bg-card border-t border-border p-4 lg:p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          {/* Previous Button */}
          <div className="flex-1">
            {!isFirstStep && (
              <Button
                variant="outline"
                onClick={onPrevious}
                disabled={isLoading}
                iconName="ChevronLeft"
                iconPosition="left"
                iconSize={16}
              >
                Previous
              </Button>
            )}
          </div>

          {/* Step Indicator - Mobile */}
          <div className="flex-1 flex justify-center md:hidden">
            <div className="flex items-center space-x-1">
              {Array.from({ length: totalSteps }, (_, index) => (
                <div
                  key={index}
                  className={`
                    w-2 h-2 rounded-full transition-all duration-300
                    ${index + 1 <= currentStep ? 'bg-primary' : 'bg-muted'}
                  `}
                />
              ))}
            </div>
          </div>

          {/* Next/Submit Button */}
          <div className="flex-1 flex justify-end">
            {isLastStep ? (
              <Button
                variant="default"
                onClick={onSubmit}
                disabled={!canProceed || isLoading}
                loading={isLoading}
                iconName="Check"
                iconPosition="right"
                iconSize={16}
              >
                Complete Profile
              </Button>
            ) : (
              <Button
                variant="default"
                onClick={onNext}
                disabled={!canProceed || isLoading}
                loading={isLoading}
                iconName="ChevronRight"
                iconPosition="right"
                iconSize={16}
              >
                Next Step
              </Button>
            )}
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground">
            {isLastStep 
              ? "Review your information and complete your profile to start finding matches"
              : "You can always come back and edit your profile later"
            }
          </p>
        </div>

        {/* Save Progress Indicator */}
        <div className="mt-2 flex items-center justify-center space-x-2">
          <Icon name="Save" size={12} className="text-success" />
          <span className="text-xs text-success">Progress automatically saved</span>
        </div>
      </div>
    </div>
  );
};

export default NavigationControls;