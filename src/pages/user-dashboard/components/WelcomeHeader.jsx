import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeHeader = ({ user, currentTime }) => {
  const getGreeting = () => {
    const hour = new Date(currentTime)?.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    if (hour < 21) return 'Good evening';
    return 'Good night';
  };

  const getIslamicGreeting = () => {
    const hour = new Date(currentTime)?.getHours();
    if (hour >= 5 && hour < 12) return 'Assalamu Alaikum';
    return 'Assalamu Alaikum wa Rahmatullahi wa Barakatuh';
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-SG', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })?.format(new Date(date));
  };

  return (
    <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-border rounded-lg shadow-islamic p-6 mb-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Sun" size={20} className="text-primary" />
            <h1 className="text-2xl font-bold text-foreground">
              {getGreeting()}, {user?.displayName || user?.name || 'User'}!
            </h1>
          </div>
          
          <p className="text-lg text-primary font-medium mb-1">
            {getIslamicGreeting()}
          </p>
          
          <p className="text-sm text-muted-foreground">
            {formatDate(currentTime)} • Welcome to your matrimonial journey
          </p>
          
          {user?.lastLoginDate && (
            <p className="text-xs text-muted-foreground mt-2">
              Last visit: {new Intl.DateTimeFormat('en-SG', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })?.format(new Date(user.lastLoginDate))}
            </p>
          )}
        </div>

        <div className="flex items-center space-x-4">
          {/* Profile Status Indicator */}
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-1">
              <div className={`w-2 h-2 rounded-full ${user?.isOnline ? 'bg-success' : 'bg-muted-foreground'}`}></div>
              <span className="text-xs text-muted-foreground">
                {user?.isOnline ? 'Online' : 'Offline'}
              </span>
            </div>
            
            {user?.membershipTier && (
              <div className="flex items-center space-x-1">
                <Icon 
                  name={user?.membershipTier === 'premium' ? 'Crown' : 'User'} 
                  size={12} 
                  className={user?.membershipTier === 'premium' ? 'text-accent' : 'text-muted-foreground'} 
                />
                <span className="text-xs font-medium text-foreground capitalize">
                  {user?.membershipTier} Member
                </span>
              </div>
            )}
          </div>

          {/* Islamic Symbol */}
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="Heart" size={24} className="text-primary" />
          </div>
        </div>
      </div>
      {/* Quick Stats */}
      {user?.stats && (
        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">
                {user?.stats?.profileViews || 0}
              </p>
              <p className="text-xs text-muted-foreground">Profile Views</p>
            </div>
            
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">
                {user?.stats?.matches || 0}
              </p>
              <p className="text-xs text-muted-foreground">Matches</p>
            </div>
            
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">
                {user?.stats?.conversations || 0}
              </p>
              <p className="text-xs text-muted-foreground">Conversations</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WelcomeHeader;