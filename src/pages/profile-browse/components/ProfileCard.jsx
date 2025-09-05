import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProfileCard = ({ 
  profile, 
  viewMode = 'grid',
  isPremium = false,
  onViewProfile,
  onSendInterest,
  className = ""
}) => {
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);

  const {
    id,
    displayName,
    age,
    location,
    education,
    occupation,
    religiosity,
    hasChildren,
    marriageGoal,
    profilePhoto,
    isOnline,
    lastActive,
    compatibility
  } = profile;

  const handleViewProfile = () => {
    navigate(`/profile-details?id=${id}`);
    onViewProfile?.(profile);
  };

  const handleSendInterest = (e) => {
    e?.stopPropagation();
    onSendInterest?.(profile);
  };

  const formatLastActive = (timestamp) => {
    const now = new Date();
    const lastActiveTime = new Date(timestamp);
    const diffInHours = Math.floor((now - lastActiveTime) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Active now';
    if (diffInHours < 24) return `Active ${diffInHours}h ago`;
    if (diffInHours < 168) return `Active ${Math.floor(diffInHours / 24)}d ago`;
    return 'Active over a week ago';
  };

  const getCompatibilityColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-muted-foreground';
  };

  if (viewMode === 'list') {
    return (
      <div className={`
        bg-card border border-border rounded-lg shadow-islamic hover:shadow-islamic-lg 
        transition-smooth cursor-pointer p-4 ${className}
      `}>
        <div className="flex space-x-4">
          {/* Profile Photo */}
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted">
              <Image
                src={isPremium ? profilePhoto : '/assets/images/blurred-profile.jpg'}
                alt={`${displayName}'s profile`}
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  isPremium ? '' : 'blur-sm'
                }`}
                onLoad={() => setImageLoaded(true)}
              />
              {!isPremium && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Icon name="Lock" size={16} className="text-white" />
                </div>
              )}
            </div>
            {isOnline && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-success border-2 border-card rounded-full"></div>
            )}
          </div>

          {/* Profile Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-lg font-semibold text-foreground truncate">
                    {displayName}
                  </h3>
                  <span className="text-sm text-muted-foreground">• {age}</span>
                  {compatibility && (
                    <span className={`text-sm font-medium ${getCompatibilityColor(compatibility)}`}>
                      {compatibility}% match
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={14} />
                    <span>{location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="GraduationCap" size={14} />
                    <span>{education}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Briefcase" size={14} />
                    <span>{occupation}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Icon name="BookOpen" size={14} className="text-primary" />
                    <span className="text-foreground">{religiosity}</span>
                  </div>
                  {hasChildren && (
                    <div className="flex items-center space-x-1">
                      <Icon name="Users" size={14} className="text-accent" />
                      <span className="text-foreground">Has children</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-1">
                    <Icon name="Heart" size={14} className="text-error" />
                    <span className="text-foreground">{marriageGoal}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleViewProfile}
                  iconName="Eye"
                  iconPosition="left"
                  iconSize={14}
                >
                  View Profile
                </Button>
                {isPremium && (
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleSendInterest}
                    iconName="Heart"
                    iconPosition="left"
                    iconSize={14}
                  >
                    Send Interest
                  </Button>
                )}
              </div>
            </div>

            <div className="mt-2 text-xs text-muted-foreground">
              {formatLastActive(lastActive)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`
        bg-card border border-border rounded-lg shadow-islamic hover:shadow-islamic-lg 
        transition-smooth cursor-pointer overflow-hidden ${className}
      `}
      onClick={handleViewProfile}
    >
      {/* Profile Photo */}
      <div className="relative aspect-[4/3] bg-muted">
        <Image
          src={isPremium ? profilePhoto : '/assets/images/blurred-profile.jpg'}
          alt={`${displayName}'s profile`}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isPremium ? '' : 'blur-sm'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {!isPremium && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="text-center text-white">
              <Icon name="Lock" size={24} className="mx-auto mb-2" />
              <p className="text-sm font-medium">Premium Required</p>
            </div>
          </div>
        )}

        {/* Online Status */}
        {isOnline && (
          <div className="absolute top-3 right-3 w-3 h-3 bg-success border-2 border-white rounded-full"></div>
        )}

        {/* Compatibility Badge */}
        {compatibility && (
          <div className="absolute top-3 left-3 bg-black/70 text-white px-2 py-1 rounded-md text-xs font-medium">
            {compatibility}% match
          </div>
        )}
      </div>
      {/* Profile Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground truncate">
            {displayName}
          </h3>
          <span className="text-sm text-muted-foreground">{age}</span>
        </div>

        <div className="space-y-2 mb-3">
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <Icon name="MapPin" size={14} />
            <span className="truncate">{location}</span>
          </div>
          
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <Icon name="GraduationCap" size={14} />
            <span className="truncate">{education}</span>
          </div>

          <div className="flex items-center space-x-1 text-sm text-foreground">
            <Icon name="BookOpen" size={14} className="text-primary" />
            <span>{religiosity}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
          <span>{formatLastActive(lastActive)}</span>
          {hasChildren && (
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={12} />
              <span>Has children</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e?.stopPropagation();
              handleViewProfile();
            }}
            iconName="Eye"
            iconPosition="left"
            iconSize={14}
            fullWidth
          >
            View
          </Button>
          {isPremium && (
            <Button
              variant="default"
              size="sm"
              onClick={handleSendInterest}
              iconName="Heart"
              iconPosition="left"
              iconSize={14}
              fullWidth
            >
              Interest
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;