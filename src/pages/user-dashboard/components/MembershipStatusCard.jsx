import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MembershipStatusCard = ({ user, dailyLimits, onUpgrade }) => {
  const navigate = useNavigate();

  const membershipTiers = {
    basic: {
      name: 'Basic',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
      icon: 'User',
      price: 'Free',
      features: ['5 profile views/day', 'Basic search filters', 'Limited messaging']
    },
    premium: {
      name: 'Premium',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      icon: 'Crown',
      price: 'SGD 23/month',
      features: ['Unlimited profile views', 'Advanced filters', 'Priority support', 'Read receipts']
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
    navigate('/membership-management');
    onUpgrade?.(currentTier);
  };

  const handleManageMembership = () => {
    navigate('/membership-management');
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-islamic p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-lg ${tierInfo?.bgColor}`}>
            <Icon name={tierInfo?.icon} size={24} className={tierInfo?.color} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{tierInfo?.name} Membership</h3>
            <p className="text-sm text-muted-foreground">{tierInfo?.price}</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          {currentTier === 'basic' && (
            <Button
              variant="default"
              size="sm"
              onClick={handleUpgrade}
              iconName="Crown"
              iconPosition="left"
              iconSize={16}
            >
              Upgrade
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleManageMembership}
            iconName="Settings"
            iconPosition="left"
            iconSize={16}
          >
            Manage
          </Button>
        </div>
      </div>
      {/* Usage Limits for Basic Users */}
      {currentTier === 'basic' && (
        <div className="space-y-4 mb-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Daily Profile Views</span>
              <span className="text-sm text-muted-foreground">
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
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Daily Messages</span>
              <span className="text-sm text-muted-foreground">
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
      {/* Features List */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-foreground mb-3">Current Features</h4>
        {tierInfo?.features?.map((feature, index) => (
          <div key={index} className="flex items-center space-x-2">
            <Icon name="Check" size={16} className="text-success" />
            <span className="text-sm text-foreground">{feature}</span>
          </div>
        ))}
      </div>
      {/* Upgrade Prompt for Basic Users */}
      {currentTier === 'basic' && (
        <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="Star" size={20} className="text-primary mt-0.5" />
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-foreground">Unlock Premium Features</h4>
              <p className="text-xs text-muted-foreground mt-1">
                Get unlimited profile views, advanced filters, and priority support for just SGD 23/month.
              </p>
              <Button
                variant="default"
                size="sm"
                onClick={handleUpgrade}
                className="mt-3"
                iconName="ArrowRight"
                iconPosition="right"
                iconSize={14}
              >
                Upgrade Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MembershipStatusCard;