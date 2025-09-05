import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const GuardianToggle = ({ 
  guardianStatus = {}, 
  onToggle,
  onInviteGuardian,
  className = ""
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const {
    isGuardian = false,
    hasGuardianAccess = false,
    guardianName = '',
    invitationStatus = 'none', // 'none', 'pending', 'accepted', 'declined'
    canInviteGuardian = true
  } = guardianStatus;

  const getStatusInfo = () => {
    if (isGuardian) {
      return {
        icon: 'Shield',
        text: 'Guardian Mode',
        description: 'You are viewing as a guardian',
        color: 'text-primary',
        bgColor: 'bg-primary/10'
      };
    }
    
    if (hasGuardianAccess) {
      return {
        icon: 'Users',
        text: 'Guardian Access',
        description: `${guardianName} has oversight access`,
        color: 'text-success',
        bgColor: 'bg-success/10'
      };
    }
    
    if (invitationStatus === 'pending') {
      return {
        icon: 'Clock',
        text: 'Invitation Pending',
        description: 'Guardian invitation sent',
        color: 'text-warning',
        bgColor: 'bg-warning/10'
      };
    }
    
    if (invitationStatus === 'declined') {
      return {
        icon: 'XCircle',
        text: 'Invitation Declined',
        description: 'Guardian declined invitation',
        color: 'text-error',
        bgColor: 'bg-error/10'
      };
    }
    
    return {
      icon: 'UserPlus',
      text: 'No Guardian',
      description: 'Invite a family member for oversight',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted'
    };
  };

  const statusInfo = getStatusInfo();

  const handleToggle = () => {
    if (isGuardian) {
      onToggle?.(!isGuardian);
    }
  };

  const handleInviteGuardian = () => {
    onInviteGuardian?.();
  };

  return (
    <div className={`relative ${className}`}>
      {/* Desktop Version */}
      <div className="hidden md:flex items-center space-x-3 px-4 py-2 bg-card border border-border rounded-lg shadow-islamic">
        <div className={`p-2 rounded-md ${statusInfo?.bgColor}`}>
          <Icon name={statusInfo?.icon} size={16} className={statusInfo?.color} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-foreground">{statusInfo?.text}</span>
            {isGuardian && (
              <Button
                variant="ghost"
                size="xs"
                onClick={handleToggle}
                className="text-muted-foreground hover:text-foreground"
              >
                Exit
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground">{statusInfo?.description}</p>
        </div>

        {!hasGuardianAccess && !isGuardian && canInviteGuardian && invitationStatus === 'none' && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleInviteGuardian}
            iconName="UserPlus"
            iconPosition="left"
            iconSize={14}
          >
            Invite
          </Button>
        )}
      </div>
      {/* Mobile Version */}
      <div className="md:hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-2 px-3 py-2 bg-card border border-border rounded-lg shadow-islamic w-full"
        >
          <div className={`p-1.5 rounded-md ${statusInfo?.bgColor}`}>
            <Icon name={statusInfo?.icon} size={14} className={statusInfo?.color} />
          </div>
          <span className="text-sm font-medium text-foreground flex-1 text-left">
            {statusInfo?.text}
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
              <div>
                <h4 className="text-sm font-medium text-foreground mb-1">Guardian Status</h4>
                <p className="text-xs text-muted-foreground">{statusInfo?.description}</p>
              </div>

              {isGuardian && (
                <div className="pt-3 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleToggle}
                    iconName="LogOut"
                    iconPosition="left"
                    iconSize={14}
                    fullWidth
                  >
                    Exit Guardian Mode
                  </Button>
                </div>
              )}

              {hasGuardianAccess && !isGuardian && (
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center space-x-2 p-3 bg-success/5 border border-success/20 rounded-md">
                    <Icon name="Shield" size={16} className="text-success" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{guardianName}</p>
                      <p className="text-xs text-muted-foreground">Has oversight access</p>
                    </div>
                  </div>
                </div>
              )}

              {invitationStatus === 'pending' && (
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center space-x-2 p-3 bg-warning/5 border border-warning/20 rounded-md">
                    <Icon name="Clock" size={16} className="text-warning" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Invitation Sent</p>
                      <p className="text-xs text-muted-foreground">Waiting for guardian response</p>
                    </div>
                  </div>
                </div>
              )}

              {!hasGuardianAccess && !isGuardian && canInviteGuardian && invitationStatus === 'none' && (
                <div className="pt-3 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleInviteGuardian}
                    iconName="UserPlus"
                    iconPosition="left"
                    iconSize={14}
                    fullWidth
                  >
                    Invite Guardian
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    Invite a family member to provide oversight and guidance in your matrimonial journey.
                  </p>
                </div>
              )}

              {invitationStatus === 'declined' && (
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center space-x-2 p-3 bg-error/5 border border-error/20 rounded-md">
                    <Icon name="XCircle" size={16} className="text-error" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Invitation Declined</p>
                      <p className="text-xs text-muted-foreground">You can send a new invitation</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleInviteGuardian}
                    iconName="UserPlus"
                    iconPosition="left"
                    iconSize={14}
                    fullWidth
                    className="mt-2"
                  >
                    Send New Invitation
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuardianToggle;