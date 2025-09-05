import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MembershipTierCard = ({ 
  tier, 
  isCurrentTier, 
  onUpgrade, 
  className = "" 
}) => {
  const tierConfig = {
    basic: {
      name: 'Basic',
      price: 'Free',
      priceSubtext: 'Forever',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted/50',
      borderColor: 'border-border',
      icon: 'User',
      features: [
        '5 profile views per day',
        'Basic search filters',
        'Blurred photos only',
        'Limited messaging (3/day)',
        'Basic profile visibility',
        'Community support'
      ],
      limitations: [
        'Cannot see clear photos',
        'Limited daily interactions',
        'Basic matching algorithm'
      ]
    },
    premium: {
      name: 'Premium',
      price: 'SGD 23',
      priceSubtext: 'per month',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent',
      icon: 'Crown',
      features: [
        'Unlimited profile views',
        'Clear photo access',
        'Advanced search filters',
        'Unlimited messaging',
        'Priority profile visibility',
        'Read receipts',
        'Enhanced matching algorithm',
        'Priority customer support',
        'Guardian portal access',
        'Profile verification badge'
      ],
      benefits: [
        '3x more profile visibility',
        'Higher match success rate',
        'Faster response times'
      ]
    }
  };

  const config = tierConfig?.[tier];
  
  return (
    <div className={`
      relative p-6 rounded-lg border-2 transition-all duration-300
      ${isCurrentTier 
        ? `${config?.borderColor} ${config?.bgColor} shadow-lg` 
        : 'border-border bg-card hover:shadow-md'
      }
      ${className}
    `}>
      {isCurrentTier && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
            Current Plan
          </span>
        </div>
      )}
      <div className="text-center mb-6">
        <div className={`inline-flex p-3 rounded-full ${config?.bgColor} mb-4`}>
          <Icon name={config?.icon} size={24} className={config?.color} />
        </div>
        
        <h3 className="text-xl font-semibold text-foreground mb-2">
          {config?.name}
        </h3>
        
        <div className="mb-4">
          <span className="text-3xl font-bold text-foreground">
            {config?.price}
          </span>
          <span className="text-sm text-muted-foreground ml-1">
            {config?.priceSubtext}
          </span>
        </div>

        {tier === 'premium' && (
          <div className="flex items-center justify-center space-x-2 text-sm text-success mb-4">
            <Icon name="Shield" size={16} />
            <span>Halal-compliant billing</span>
          </div>
        )}
      </div>
      <div className="space-y-4 mb-6">
        <div>
          <h4 className="font-medium text-foreground mb-3">Features included:</h4>
          <ul className="space-y-2">
            {config?.features?.map((feature, index) => (
              <li key={index} className="flex items-start space-x-2">
                <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm text-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {config?.benefits && (
          <div className="pt-4 border-t border-border">
            <h4 className="font-medium text-foreground mb-3">Additional benefits:</h4>
            <ul className="space-y-2">
              {config?.benefits?.map((benefit, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <Icon name="Star" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {config?.limitations && (
          <div className="pt-4 border-t border-border">
            <h4 className="font-medium text-muted-foreground mb-3">Limitations:</h4>
            <ul className="space-y-2">
              {config?.limitations?.map((limitation, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <Icon name="X" size={16} className="text-error mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{limitation}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="text-center">
        {isCurrentTier ? (
          <Button variant="outline" disabled fullWidth>
            Current Plan
          </Button>
        ) : (
          <Button 
            variant={tier === 'premium' ? 'default' : 'outline'}
            onClick={() => onUpgrade(tier)}
            fullWidth
            iconName={tier === 'premium' ? 'Crown' : 'ArrowUp'}
            iconPosition="left"
          >
            {tier === 'premium' ? 'Upgrade to Premium' : 'Current Plan'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default MembershipTierCard;