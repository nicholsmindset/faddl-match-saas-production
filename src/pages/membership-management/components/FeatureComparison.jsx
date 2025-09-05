import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureComparison = ({ className = "" }) => {
  const features = [
    {
      category: 'Profile & Discovery',
      items: [
        {
          name: 'Profile views per day',
          basic: '5 views',
          premium: 'Unlimited',
          icon: 'Eye'
        },
        {
          name: 'Photo visibility',
          basic: 'Blurred only',
          premium: 'Clear photos',
          icon: 'Camera'
        },
        {
          name: 'Search filters',
          basic: 'Basic filters',
          premium: 'Advanced filters',
          icon: 'Filter'
        },
        {
          name: 'Profile visibility',
          basic: 'Standard',
          premium: '3x higher priority',
          icon: 'TrendingUp'
        }
      ]
    },
    {
      category: 'Communication',
      items: [
        {
          name: 'Messages per day',
          basic: '3 messages',
          premium: 'Unlimited',
          icon: 'MessageCircle'
        },
        {
          name: 'Chat features',
          basic: 'Basic messaging',
          premium: 'Read receipts, typing indicators',
          icon: 'MessageSquare'
        },
        {
          name: 'Response priority',
          basic: 'Standard',
          premium: 'Priority delivery',
          icon: 'Zap'
        }
      ]
    },
    {
      category: 'Guardian Features',
      items: [
        {
          name: 'Guardian portal access',
          basic: 'Not available',
          premium: 'Full access',
          icon: 'Shield'
        },
        {
          name: 'Family oversight',
          basic: 'Limited',
          premium: 'Complete oversight',
          icon: 'Users'
        }
      ]
    },
    {
      category: 'Support & Verification',
      items: [
        {
          name: 'Customer support',
          basic: 'Community support',
          premium: 'Priority support',
          icon: 'Headphones'
        },
        {
          name: 'Profile verification',
          basic: 'Not available',
          premium: 'Verification badge',
          icon: 'CheckCircle'
        },
        {
          name: 'Matching algorithm',
          basic: 'Basic matching',
          premium: 'Enhanced AI matching',
          icon: 'Heart'
        }
      ]
    }
  ];

  const getFeatureStatus = (basicValue, premiumValue, isPremium) => {
    if (isPremium) {
      return {
        value: premiumValue,
        available: true,
        color: 'text-success',
        icon: 'Check'
      };
    } else {
      const isLimited = basicValue?.includes('Not available') || basicValue?.includes('Limited');
      return {
        value: basicValue,
        available: !isLimited,
        color: isLimited ? 'text-error' : 'text-foreground',
        icon: isLimited ? 'X' : 'Check'
      };
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Feature Comparison</h3>
        <p className="text-sm text-muted-foreground">
          Compare what's included in each membership tier
        </p>
      </div>
      <div className="space-y-8">
        {features?.map((category, categoryIndex) => (
          <div key={categoryIndex}>
            <h4 className="font-medium text-foreground mb-4 pb-2 border-b border-border">
              {category?.category}
            </h4>
            
            <div className="space-y-4">
              {category?.items?.map((feature, featureIndex) => (
                <div key={featureIndex} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-muted rounded-lg">
                      <Icon name={feature?.icon} size={16} className="text-muted-foreground" />
                    </div>
                    <span className="font-medium text-foreground">{feature?.name}</span>
                  </div>

                  <div className="md:text-center">
                    <div className="flex items-center space-x-2 md:justify-center">
                      {(() => {
                        const status = getFeatureStatus(feature?.basic, feature?.premium, false);
                        return (
                          <>
                            <Icon 
                              name={status?.icon} 
                              size={14} 
                              className={status?.color} 
                            />
                            <span className={`text-sm ${status?.color}`}>
                              {status?.value}
                            </span>
                          </>
                        );
                      })()}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 md:text-center">
                      Basic
                    </div>
                  </div>

                  <div className="md:text-center">
                    <div className="flex items-center space-x-2 md:justify-center">
                      {(() => {
                        const status = getFeatureStatus(feature?.basic, feature?.premium, true);
                        return (
                          <>
                            <Icon 
                              name={status?.icon} 
                              size={14} 
                              className={status?.color} 
                            />
                            <span className={`text-sm ${status?.color}`}>
                              {status?.value}
                            </span>
                          </>
                        );
                      })()}
                    </div>
                    <div className="text-xs text-accent font-medium mt-1 md:text-center">
                      Premium
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Star" size={20} className="text-primary mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-2">Why Choose Premium?</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• 3x more profile visibility and matches</li>
              <li>• Access to clear photos for better connections</li>
              <li>• Unlimited communication with potential matches</li>
              <li>• Guardian portal for family involvement</li>
              <li>• Priority customer support</li>
              <li>• Enhanced matching algorithm for better compatibility</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureComparison;