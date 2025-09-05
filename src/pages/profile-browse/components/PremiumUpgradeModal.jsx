import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PremiumUpgradeModal = ({ 
  isOpen, 
  onClose, 
  onUpgrade,
  trigger = 'limit_reached' // 'limit_reached', 'chat_request', 'clear_photos'
}) => {
  if (!isOpen) return null;

  const getModalContent = () => {
    switch (trigger) {
      case 'limit_reached':
        return {
          title: 'Daily Limit Reached',
          description: 'You\'ve reached your daily profile viewing limit. Upgrade to Premium for unlimited access.',
          icon: 'AlertCircle',
          iconColor: 'text-error'
        };
      case 'chat_request':
        return {
          title: 'Premium Feature Required',
          description: 'Sending chat requests is a Premium feature. Upgrade to connect with potential matches.',
          icon: 'MessageCircle',
          iconColor: 'text-accent'
        };
      case 'clear_photos':
        return {
          title: 'See Clear Photos',
          description: 'Premium members can view clear, unblurred profile photos and access enhanced features.',
          icon: 'Eye',
          iconColor: 'text-primary'
        };
      default:
        return {
          title: 'Upgrade to Premium',
          description: 'Unlock all features and enhance your matrimonial journey.',
          icon: 'Crown',
          iconColor: 'text-accent'
        };
    }
  };

  const content = getModalContent();

  const premiumFeatures = [
    {
      icon: 'Eye',
      title: 'Clear Profile Photos',
      description: 'View unblurred photos of all members'
    },
    {
      icon: 'MessageCircle',
      title: 'Unlimited Chat Requests',
      description: 'Send messages to potential matches'
    },
    {
      icon: 'Users',
      title: 'Unlimited Profile Views',
      description: 'Browse as many profiles as you want'
    },
    {
      icon: 'Filter',
      title: 'Advanced Filters',
      description: 'Access premium search filters'
    },
    {
      icon: 'CheckCircle',
      title: 'Read Receipts',
      description: 'Know when your messages are read'
    },
    {
      icon: 'Shield',
      title: 'Priority Support',
      description: 'Get faster customer support'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg shadow-islamic-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-md bg-accent/10`}>
                <Icon name={content?.icon} size={24} className={content?.iconColor} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  {content?.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {content?.description}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-muted-foreground hover:text-foreground transition-smooth rounded"
            >
              <Icon name="X" size={20} />
            </button>
          </div>
        </div>

        {/* Premium Features */}
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Icon name="Crown" size={16} />
              <span>Premium Membership</span>
            </div>
            <div className="text-3xl font-bold text-foreground mb-1">
              SGD 23<span className="text-lg text-muted-foreground">/month</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Billed monthly • Cancel anytime
            </p>
          </div>

          <div className="space-y-4 mb-6">
            {premiumFeatures?.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="p-1.5 bg-success/10 rounded-md">
                  <Icon name={feature?.icon} size={16} className="text-success" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground">
                    {feature?.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {feature?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              variant="default"
              size="lg"
              onClick={onUpgrade}
              iconName="Crown"
              iconPosition="left"
              iconSize={16}
              fullWidth
            >
              Upgrade to Premium
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              fullWidth
            >
              Maybe Later
            </Button>
          </div>

          {/* Trust Signals */}
          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Shield" size={12} />
                <span>PDPA Compliant</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Lock" size={12} />
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="RefreshCw" size={12} />
                <span>Cancel Anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumUpgradeModal;