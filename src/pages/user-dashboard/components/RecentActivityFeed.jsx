import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const RecentActivityFeed = ({ activities, guardianStatus, onActivityClick }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all'); // 'all', 'views', 'messages', 'matches'

  const activityTypes = {
    profile_view: {
      icon: 'Eye',
      color: 'text-success',
      bgColor: 'bg-success/10',
      label: 'Profile View'
    },
    chat_request: {
      icon: 'MessageCircle',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      label: 'Chat Request'
    },
    match: {
      icon: 'Heart',
      color: 'text-error',
      bgColor: 'bg-error/10',
      label: 'New Match'
    },
    guardian_activity: {
      icon: 'Shield',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      label: 'Guardian Activity'
    },
    membership: {
      icon: 'Crown',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      label: 'Membership'
    }
  };

  const filteredActivities = activities?.filter(activity => {
    if (filter === 'all') return true;
    if (filter === 'views') return activity?.type === 'profile_view';
    if (filter === 'messages') return activity?.type === 'chat_request';
    if (filter === 'matches') return activity?.type === 'match';
    return true;
  });

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleActivityClick = (activity) => {
    if (activity?.type === 'profile_view' || activity?.type === 'match') {
      navigate('/profile-details', { state: { profileId: activity?.profileId } });
    } else if (activity?.type === 'chat_request') {
      navigate('/chat-interface', { state: { chatId: activity?.chatId } });
    }
    onActivityClick?.(activity);
  };

  const handleViewAllActivity = () => {
    // Navigate to full activity page or expand current view
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-islamic p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleViewAllActivity}
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={16}
        >
          View All
        </Button>
      </div>
      {/* Filter Tabs */}
      <div className="flex space-x-1 mb-6 p-1 bg-muted rounded-lg">
        {[
          { key: 'all', label: 'All' },
          { key: 'views', label: 'Views' },
          { key: 'messages', label: 'Messages' },
          { key: 'matches', label: 'Matches' }
        ]?.map((tab) => (
          <button
            key={tab?.key}
            onClick={() => setFilter(tab?.key)}
            className={`
              flex-1 px-3 py-2 text-sm font-medium rounded-md transition-smooth
              ${filter === tab?.key
                ? 'bg-card text-foreground shadow-islamic'
                : 'text-muted-foreground hover:text-foreground'
              }
            `}
          >
            {tab?.label}
          </button>
        ))}
      </div>
      {/* Activity List */}
      {filteredActivities?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="Activity" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">No Recent Activity</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Start browsing profiles to see your activity here
          </p>
          <Button
            variant="default"
            onClick={() => navigate('/profile-browse')}
            iconName="Users"
            iconPosition="left"
            iconSize={16}
          >
            Browse Profiles
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredActivities?.slice(0, 5)?.map((activity) => {
            const typeInfo = activityTypes?.[activity?.type] || activityTypes?.profile_view;
            
            return (
              <div
                key={activity?.id}
                onClick={() => handleActivityClick(activity)}
                className="flex items-start space-x-4 p-4 bg-muted/30 border border-border rounded-lg hover:bg-muted/50 transition-smooth cursor-pointer"
              >
                <div className={`p-2 rounded-md ${typeInfo?.bgColor} flex-shrink-0`}>
                  <Icon name={typeInfo?.icon} size={16} className={typeInfo?.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-foreground">
                        {activity?.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {activity?.description}
                      </p>
                      
                      {activity?.profileName && (
                        <div className="flex items-center space-x-2 mt-2">
                          {activity?.profilePhoto && (
                            <div className="w-6 h-6 rounded-full overflow-hidden">
                              <Image
                                src={activity?.profilePhoto}
                                alt={activity?.profileName}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <span className="text-xs font-medium text-foreground">
                            {activity?.profileName}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-2">
                      <span className="text-xs text-muted-foreground">
                        {formatTimeAgo(activity?.timestamp)}
                      </span>
                      {!activity?.read && (
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      )}
                    </div>
                  </div>
                </div>
                {/* Guardian Oversight Indicator */}
                {guardianStatus?.hasGuardianAccess && activity?.type === 'chat_request' && (
                  <div className="flex-shrink-0">
                    <div className="flex items-center space-x-1 px-2 py-1 bg-warning/10 border border-warning/20 rounded-md">
                      <Icon name="Shield" size={12} className="text-warning" />
                      <span className="text-xs text-warning">Guardian</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredActivities?.length > 5 && (
            <div className="text-center pt-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleViewAllActivity}
                iconName="ChevronDown"
                iconPosition="right"
                iconSize={16}
              >
                View {filteredActivities?.length - 5} More Activities
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RecentActivityFeed;