import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GuardianHeader = ({ 
  guardianInfo = {},
  wardInfo = {},
  onSwitchWard,
  onExitGuardianMode,
  className = ""
}) => {
  const wards = [
    {
      id: 1,
      name: "Aisha Rahman",
      relationship: "Daughter",
      profileStatus: "active",
      lastActive: "2 hours ago"
    },
    {
      id: 2,
      name: "Fatima Ali",
      relationship: "Sister",
      profileStatus: "pending_approval",
      lastActive: "1 day ago"
    }
  ];

  const currentWard = wardInfo || wards?.[0];

  return (
    <div className={`bg-card border-b border-border ${className}`}>
      <div className="px-6 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* Guardian Info */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Shield" size={24} className="text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">Guardian Portal</h1>
              <p className="text-sm text-muted-foreground">
                Managing as {guardianInfo?.name || "Ahmad Hassan"} • {guardianInfo?.relationship || "Father"}
              </p>
            </div>
          </div>

          {/* Ward Selection & Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            {/* Ward Selector */}
            <div className="flex items-center space-x-3 px-4 py-2 bg-muted rounded-lg">
              <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                <Icon name="User" size={16} className="text-accent" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {currentWard?.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {currentWard?.relationship} • {currentWard?.lastActive}
                </p>
              </div>
              {wards?.length > 1 && (
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={onSwitchWard}
                  iconName="ChevronDown"
                  iconSize={14}
                >
                  Switch
                </Button>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onExitGuardianMode}
                iconName="LogOut"
                iconPosition="left"
                iconSize={16}
              >
                Exit Portal
              </Button>
            </div>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              currentWard?.profileStatus === 'active' ? 'bg-success' : 
              currentWard?.profileStatus === 'pending_approval' ? 'bg-warning' : 'bg-error'
            }`} />
            <span className="text-sm text-muted-foreground">
              Profile: {currentWard?.profileStatus === 'active' ? 'Active' : 
                      currentWard?.profileStatus === 'pending_approval' ? 'Pending Approval' : 'Inactive'}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={14} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Last active: {currentWard?.lastActive}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <Icon name="Eye" size={14} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Oversight level: Full supervision
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuardianHeader;