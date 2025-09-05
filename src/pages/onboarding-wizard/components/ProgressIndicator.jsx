import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep, totalSteps, stepLabels }) => {
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full bg-card border-b border-border p-4 lg:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(progressPercentage)}% Complete
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Step Labels - Desktop */}
        <div className="hidden md:flex items-center justify-between">
          {stepLabels?.map((label, index) => {
            const stepNumber = index + 1;
            const isCompleted = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;
            
            return (
              <div key={index} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                    ${isCompleted 
                      ? 'bg-primary text-primary-foreground' 
                      : isCurrent 
                        ? 'bg-primary text-primary-foreground ring-2 ring-primary/20' 
                        : 'bg-muted text-muted-foreground'
                    }
                  `}>
                    {isCompleted ? (
                      <Icon name="Check" size={16} />
                    ) : (
                      stepNumber
                    )}
                  </div>
                  <span className={`
                    text-xs mt-2 text-center max-w-20
                    ${isCurrent ? 'text-foreground font-medium' : 'text-muted-foreground'}
                  `}>
                    {label}
                  </span>
                </div>
                {index < stepLabels?.length - 1 && (
                  <div className={`
                    w-12 h-0.5 mx-2 transition-all duration-300
                    ${isCompleted ? 'bg-primary' : 'bg-muted'}
                  `} />
                )}
              </div>
            );
          })}
        </div>

        {/* Current Step Label - Mobile */}
        <div className="md:hidden text-center">
          <h2 className="text-lg font-semibold text-foreground">
            {stepLabels?.[currentStep - 1]}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;