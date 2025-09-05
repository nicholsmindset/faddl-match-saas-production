import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionsCard = ({ user, dailyLimits, onActionClick }) => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'browse',
      title: 'Browse Profiles',
      description: 'Discover compatible matches',
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      route: '/profile-browse',
      requiresPremium: false
    },
    {
      id: 'messages',
      title: 'View Messages',
      description: 'Check your conversations',
      icon: 'MessageCircle',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      route: '/chat-interface',
      requiresPremium: true
    },
    {
      id: 'preferences',
      title: 'Update Preferences',
      description: 'Refine your search criteria',
      icon: 'Settings',
      color: 'text-success',
      bgColor: 'bg-success/10',
      route: '/onboarding-wizard',
      requiresPremium: false
    },
    {
      id: 'profile',
      title: 'Edit Profile',
      description: 'Update your information',
      icon: 'Edit',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      route: '/onboarding-wizard',
      requiresPremium: false
    }
  ];

  const handleActionClick = (action) => {
    if (action?.requiresPremium && !user?.isPremium) {
      navigate('/membership-management');
      onActionClick?.('upgrade-required', action);
      return;
    }
    
    navigate(action?.route);
    onActionClick?.(action?.id, action);
  };

  const getUsageInfo = (actionId) => {
    if (actionId === 'browse' && !user?.isPremium) {
      const used = dailyLimits?.profileViews?.used || 0;
      const limit = dailyLimits?.profileViews?.limit || 5;
      return { used, limit, remaining: limit - used };
    }
    if (actionId === 'messages' && !user?.isPremium) {
      const used = dailyLimits?.messages?.used || 0;
      const limit = dailyLimits?.messages?.limit || 3;
      return { used, limit, remaining: limit - used };
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-islamic p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        <Icon name="Zap" size={20} className="text-primary" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quickActions?.map((action) => {
          const usageInfo = getUsageInfo(action?.id);
          const isLimited = usageInfo && usageInfo?.remaining <= 0;
          
          return (
            <button
              key={action?.id}
              onClick={() => handleActionClick(action)}
              disabled={isLimited}
              className={`
                p-4 text-left border border-border rounded-lg transition-smooth hover-lift
                ${isLimited 
                  ? 'opacity-50 cursor-not-allowed bg-muted/30' :'hover:bg-muted/30 hover:border-primary/20'
                }
              `}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-md ${action?.bgColor} flex-shrink-0`}>
                  <Icon name={action?.icon} size={20} className={action?.color} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-sm font-semibold text-foreground">
                      {action?.title}
                    </h4>
                    {action?.requiresPremium && !user?.isPremium && (
                      <Icon name="Crown" size={12} className="text-accent" />
                    )}
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2">
                    {action?.description}
                  </p>

                  {/* Usage Information */}
                  {usageInfo && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {usageInfo?.used}/{usageInfo?.limit} used today
                      </span>
                      {isLimited && (
                        <span className="text-xs text-error font-medium">
                          Limit reached
                        </span>
                      )}
                    </div>
                  )}

                  {/* Premium Required */}
                  {action?.requiresPremium && !user?.isPremium && (
                    <div className="flex items-center space-x-1 mt-2">
                      <Icon name="Lock" size={12} className="text-accent" />
                      <span className="text-xs text-accent font-medium">
                        Premium required
                      </span>
                    </div>
                  )}
                </div>

                <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
              </div>
            </button>
          );
        })}
      </div>
      {/* Additional Actions */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/guardian-portal')}
            iconName="Shield"
            iconPosition="left"
            iconSize={14}
          >
            Guardian Portal
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/membership-management')}
            iconName="CreditCard"
            iconPosition="left"
            iconSize={14}
          >
            Billing
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {/* Handle help */}}
            iconName="HelpCircle"
            iconPosition="left"
            iconSize={14}
          >
            Help
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsCard;