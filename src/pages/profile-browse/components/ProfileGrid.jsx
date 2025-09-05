import React from 'react';
import ProfileCard from './ProfileCard';
import Icon from '../../../components/AppIcon';


const ProfileGrid = ({ 
  profiles = [],
  viewMode = 'grid',
  isPremium = false,
  onViewProfile,
  onSendInterest,
  className = ""
}) => {
  if (profiles?.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Users" size={24} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No profiles found</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Try adjusting your filters or search criteria to find more compatible matches.
        </p>
      </div>
    );
  }

  const gridClasses = viewMode === 'grid' ?'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' :'space-y-4';

  return (
    <div className={`${gridClasses} ${className}`}>
      {profiles?.map((profile) => (
        <ProfileCard
          key={profile?.id}
          profile={profile}
          viewMode={viewMode}
          isPremium={isPremium}
          onViewProfile={onViewProfile}
          onSendInterest={onSendInterest}
        />
      ))}
    </div>
  );
};

export default ProfileGrid;