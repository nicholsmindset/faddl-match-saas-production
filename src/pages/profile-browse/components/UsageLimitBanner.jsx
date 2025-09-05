import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UsageLimitBanner = ({ 
  dailyLimits,
  onUpgrade,
  className = ""
}) => {
  const { profileViews = {} } = dailyLimits;
  const { used = 0, limit = 5 } = profileViews;
  
  const remainingViews = Math.max(0, limit - used);
  const isNearLimit = remainingViews <= 2;
  const isAtLimit = remainingViews === 0;

  if (isAtLimit) {
    return (
      <div className={`bg-error/10 border border-error/20 rounded-lg p-4 ${className}`}>
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-error/20 rounded-md">
            <Icon name="AlertCircle" size={20} className="text-error" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground mb-1">
              Daily Profile View Limit Reached
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              You've viewed {used} profiles today. Upgrade to Premium for unlimited profile views and enhanced features.
            </p>
            <Button
              variant="default"
              size="sm"
              onClick={onUpgrade}
              iconName="Crown"
              iconPosition="left"
              iconSize={14}
            >
              Upgrade to Premium
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isNearLimit) {
    return (
      <div className={`bg-warning/10 border border-warning/20 rounded-lg p-4 ${className}`}>
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-warning/20 rounded-md">
            <Icon name="AlertTriangle" size={20} className="text-warning" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground mb-1">
              Almost at Daily Limit
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              You have {remainingViews} profile view{remainingViews !== 1 ? 's' : ''} remaining today. Consider upgrading for unlimited access.
            </p>
            <div className="flex items-center space-x-3">
              <div className="flex-1">
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-warning h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(used / limit) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {used}/{limit} views used
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={onUpgrade}
                iconName="Crown"
                iconPosition="left"
                iconSize={14}
              >
                Upgrade
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default UsageLimitBanner;