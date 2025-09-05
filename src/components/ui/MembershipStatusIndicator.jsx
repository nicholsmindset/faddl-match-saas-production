import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const MembershipStatusIndicator = ({ 
  user, 
  dailyLimits = {}, 
  onUpgrade,
  className = ""
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const membershipTiers = {
    basic: {
      name: 'Basic',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
      icon: 'User',
      features: ['5 profile views/day', 'Basic search filters', 'Limited messaging']
    },
    premium: {
      name: 'Premium',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      icon: 'Crown',
      features: ['Unlimited profile views', 'Advanced filters', 'Priority support', 'Read receipts']
    },
    elite: {
      name: 'Elite',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      icon: 'Star',
      features: ['All Premium features', 'Profile verification', 'Dedicated matchmaker', 'Guardian portal access']
    }
  };

  const currentTier = user?.membershipTier || 'basic';
  const tierInfo = membershipTiers?.[currentTier];
  
  const profileViewsUsed = dailyLimits?.profileViews?.used || 0;
  const profileViewsLimit = dailyLimits?.profileViews?.limit || 5;
  const messagesUsed = dailyLimits?.messages?.used || 0;
  const messagesLimit = dailyLimits?.messages?.limit || 3;

  const getProgressPercentage = (used, limit) => {
    return Math.min((used / limit) * 100, 100);
  };

  const getProgressColor = (used, limit) => {
    const percentage = (used / limit) * 100;
    if (percentage >= 90) return 'bg-error';
    if (percentage >= 70) return 'bg-warning';
    return 'bg-success';
  };

  const handleUpgrade = () => {
    onUpgrade?.(currentTier);
  };

  return (
    <div className={`relative ${className}`}>
      {/* Desktop Version */}
      <div className="hidden md:flex items-center space-x-3 px-4 py-2 bg-card border border-border rounded-lg shadow-islamic">
        <div className={`p-2 rounded-md ${tierInfo?.bgColor}`}>
          <Icon name={tierInfo?.icon} size={16} className={tierInfo?.color} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-foreground">{tierInfo?.name} Member</span>
            {currentTier === 'basic' && (
              <Button
                variant="ghost"
                size="xs"
                onClick={handleUpgrade}
                className="text-accent hover:text-accent-foreground hover:bg-accent"
              >
                Upgrade
              </Button>
            )}
          </div>
          
          {currentTier === 'basic' && (
            <div className="flex items-center space-x-4 mt-1">
              <div className="flex items-center space-x-1">
                <span className="text-xs text-muted-foreground">Views:</span>
                <span className="text-xs font-medium text-foreground">
                  {profileViewsUsed}/{profileViewsLimit}
                </span>
                <div className="w-12 h-1 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${getProgressColor(profileViewsUsed, profileViewsLimit)}`}
                    style={{ width: `${getProgressPercentage(profileViewsUsed, profileViewsLimit)}%` }}
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-1">
                <span className="text-xs text-muted-foreground">Messages:</span>
                <span className="text-xs font-medium text-foreground">
                  {messagesUsed}/{messagesLimit}
                </span>
                <div className="w-12 h-1 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${getProgressColor(messagesUsed, messagesLimit)}`}
                    style={{ width: `${getProgressPercentage(messagesUsed, messagesLimit)}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Mobile Version */}
      <div className="md:hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-2 px-3 py-2 bg-card border border-border rounded-lg shadow-islamic w-full"
        >
          <div className={`p-1.5 rounded-md ${tierInfo?.bgColor}`}>
            <Icon name={tierInfo?.icon} size={14} className={tierInfo?.color} />
          </div>
          <span className="text-sm font-medium text-foreground flex-1 text-left">
            {tierInfo?.name}
          </span>
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="text-muted-foreground" 
          />
        </button>

        {isExpanded && (
          <div className="mt-2 p-4 bg-card border border-border rounded-lg shadow-islamic animate-slide-in">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Membership Status</span>
                {currentTier === 'basic' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleUpgrade}
                    iconName="Crown"
                    iconPosition="left"
                    iconSize={14}
                  >
                    Upgrade
                  </Button>
                )}
              </div>

              {currentTier === 'basic' && (
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">Profile Views Today</span>
                      <span className="text-xs font-medium text-foreground">
                        {profileViewsUsed}/{profileViewsLimit}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${getProgressColor(profileViewsUsed, profileViewsLimit)}`}
                        style={{ width: `${getProgressPercentage(profileViewsUsed, profileViewsLimit)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">Messages Today</span>
                      <span className="text-xs font-medium text-foreground">
                        {messagesUsed}/{messagesLimit}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${getProgressColor(messagesUsed, messagesLimit)}`}
                        style={{ width: `${getProgressPercentage(messagesUsed, messagesLimit)}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Features included:</p>
                <ul className="space-y-1">
                  {tierInfo?.features?.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Icon name="Check" size={12} className="text-success" />
                      <span className="text-xs text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MembershipStatusIndicator;