import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ChatHeader = ({ 
  conversation,
  onBack,
  onProfileView,
  onReport,
  onBlock,
  onGuardianToggle,
  guardianMode = false,
  className = ""
}) => {
  const [showMenu, setShowMenu] = useState(false);

  if (!conversation) {
    return (
      <div className={`bg-card border-b border-border p-4 ${className}`}>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-muted rounded-full animate-pulse"></div>
          <div className="flex-1">
            <div className="h-4 bg-muted rounded animate-pulse mb-2"></div>
            <div className="h-3 bg-muted rounded animate-pulse w-24"></div>
          </div>
        </div>
      </div>
    );
  }

  const { participant, status, guardianOverSight } = conversation;

  const getStatusText = () => {
    if (participant?.isOnline) return 'Online';
    if (participant?.lastSeen) {
      const lastSeen = new Date(participant.lastSeen);
      const now = new Date();
      const diffInMinutes = Math.floor((now - lastSeen) / (1000 * 60));
      
      if (diffInMinutes < 60) return `Active ${diffInMinutes}m ago`;
      if (diffInMinutes < 1440) return `Active ${Math.floor(diffInMinutes / 60)}h ago`;
      return `Active ${Math.floor(diffInMinutes / 1440)}d ago`;
    }
    return 'Offline';
  };

  const getStatusColor = () => {
    if (participant?.isOnline) return 'text-success';
    return 'text-muted-foreground';
  };

  return (
    <div className={`bg-card border-b border-border p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* Mobile Back Button */}
          <Button
            variant="ghost"
            size="sm"
            iconName="ArrowLeft"
            onClick={onBack}
            className="md:hidden"
          />

          {/* Profile Info */}
          <button
            onClick={onProfileView}
            className="flex items-center space-x-3 hover:bg-muted rounded-md p-2 -m-2 transition-smooth"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                <Image
                  src={participant?.avatar}
                  alt={participant?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {participant?.isOnline && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success border-2 border-card rounded-full"></div>
              )}
            </div>
            
            <div className="text-left">
              <div className="flex items-center space-x-2">
                <h3 className="text-sm font-semibold text-foreground">{participant?.name}</h3>
                {participant?.isVerified && (
                  <Icon name="BadgeCheck" size={14} className="text-primary" />
                )}
              </div>
              <p className={`text-xs ${getStatusColor()}`}>
                {getStatusText()}
              </p>
            </div>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          {/* Guardian Mode Toggle */}
          {guardianOverSight && (
            <Button
              variant={guardianMode ? "default" : "ghost"}
              size="sm"
              iconName="Shield"
              onClick={onGuardianToggle}
              className={guardianMode ? "bg-warning text-warning-foreground" : "text-warning hover:bg-warning/10"}
            />
          )}

          {/* Video Call (Premium Feature) */}
          <Button
            variant="ghost"
            size="sm"
            iconName="Video"
            className="text-muted-foreground hover:text-foreground hidden sm:flex"
            disabled
          />

          {/* Voice Call (Premium Feature) */}
          <Button
            variant="ghost"
            size="sm"
            iconName="Phone"
            className="text-muted-foreground hover:text-foreground hidden sm:flex"
            disabled
          />

          {/* Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              iconName="MoreVertical"
              onClick={() => setShowMenu(!showMenu)}
              className="text-muted-foreground hover:text-foreground"
            />

            {showMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-islamic-lg z-50 animate-fade-in">
                <div className="py-2">
                  <button
                    onClick={() => {
                      onProfileView();
                      setShowMenu(false);
                    }}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                  >
                    <Icon name="User" size={16} />
                    <span>View Profile</span>
                  </button>

                  <div className="border-t border-border my-1"></div>

                  <button
                    onClick={() => {
                      onReport();
                      setShowMenu(false);
                    }}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-warning hover:bg-warning/10 transition-smooth"
                  >
                    <Icon name="Flag" size={16} />
                    <span>Report User</span>
                  </button>

                  <button
                    onClick={() => {
                      onBlock();
                      setShowMenu(false);
                    }}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-error hover:bg-error/10 transition-smooth"
                  >
                    <Icon name="Ban" size={16} />
                    <span>Block User</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Status Indicators */}
      <div className="flex items-center space-x-4 mt-3">
        {status === 'pending' && (
          <div className="flex items-center space-x-1 text-warning">
            <Icon name="Clock" size={12} />
            <span className="text-xs">Chat request pending</span>
          </div>
        )}

        {guardianOverSight && (
          <div className="flex items-center space-x-1 text-warning">
            <Icon name="Shield" size={12} />
            <span className="text-xs">Guardian oversight active</span>
          </div>
        )}

        {participant?.membershipTier === 'premium' && (
          <div className="flex items-center space-x-1 text-accent">
            <Icon name="Crown" size={12} />
            <span className="text-xs">Premium member</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatHeader;