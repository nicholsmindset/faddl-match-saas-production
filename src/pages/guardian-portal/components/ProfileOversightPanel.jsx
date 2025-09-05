import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ProfileOversightPanel = ({ 
  profileData = {},
  pendingChanges = [],
  onApproveChange,
  onRejectChange,
  onViewFullProfile,
  className = ""
}) => {
  const [activeTab, setActiveTab] = useState('overview');

  const mockProfileData = {
    name: "Aisha Rahman",
    age: 28,
    location: "Singapore",
    occupation: "Teacher",
    education: "Bachelor\'s in Education",
    sect: "Sunni",
    religiosity: "Practicing",
    maritalStatus: "Divorced",
    children: "1 child",
    profilePhoto: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
    completeness: 85,
    lastUpdated: "2 days ago"
  };

  const mockPendingChanges = [
    {
      id: 1,
      type: "photo",
      field: "Profile Photo",
      oldValue: "current_photo.jpg",
      newValue: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      timestamp: "2 hours ago",
      reason: "Updated profile picture for better visibility"
    },
    {
      id: 2,
      type: "text",
      field: "About Me",
      oldValue: "Looking for a caring partner...",
      newValue: "Seeking a compassionate life partner who shares Islamic values and understands the importance of family. I believe in building a relationship based on mutual respect, understanding, and shared goals for the future.",
      timestamp: "1 day ago",
      reason: "Expanded description to better reflect personality"
    }
  ];

  const profile = { ...mockProfileData, ...profileData };
  const changes = pendingChanges?.length > 0 ? pendingChanges : mockPendingChanges;

  const tabs = [
    { key: 'overview', label: 'Overview', icon: 'User' },
    { key: 'changes', label: 'Pending Changes', icon: 'Clock', badge: changes?.length },
    { key: 'activity', label: 'Recent Activity', icon: 'Activity' }
  ];

  const handleApprove = (changeId) => {
    onApproveChange?.(changeId);
  };

  const handleReject = (changeId) => {
    onRejectChange?.(changeId);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Profile Summary */}
      <div className="flex items-start space-x-4 p-4 bg-muted/50 rounded-lg">
        <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
          <Image
            src={profile?.profilePhoto}
            alt={profile?.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-foreground">{profile?.name}</h3>
          <p className="text-sm text-muted-foreground">
            {profile?.age} years • {profile?.location} • {profile?.occupation}
          </p>
          <div className="flex items-center space-x-4 mt-2">
            <div className="flex items-center space-x-1">
              <Icon name="GraduationCap" size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{profile?.education}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Heart" size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{profile?.maritalStatus}</span>
            </div>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onViewFullProfile}
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={14}
        >
          View Full
        </Button>
      </div>

      {/* Profile Completeness */}
      <div className="p-4 border border-border rounded-lg">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-foreground">Profile Completeness</h4>
          <span className="text-sm font-medium text-primary">{profile?.completeness}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${profile?.completeness}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Last updated {profile?.lastUpdated}
        </p>
      </div>

      {/* Key Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border border-border rounded-lg">
          <h4 className="font-medium text-foreground mb-3">Religious Information</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Sect:</span>
              <span className="text-sm text-foreground">{profile?.sect}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Religiosity:</span>
              <span className="text-sm text-foreground">{profile?.religiosity}</span>
            </div>
          </div>
        </div>

        <div className="p-4 border border-border rounded-lg">
          <h4 className="font-medium text-foreground mb-3">Family Status</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Marital Status:</span>
              <span className="text-sm text-foreground">{profile?.maritalStatus}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Children:</span>
              <span className="text-sm text-foreground">{profile?.children}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPendingChanges = () => (
    <div className="space-y-4">
      {changes?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">All Changes Approved</h3>
          <p className="text-sm text-muted-foreground">
            There are no pending changes requiring your approval.
          </p>
        </div>
      ) : (
        changes?.map((change) => (
          <div key={change?.id} className="p-4 border border-border rounded-lg">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Icon 
                  name={change?.type === 'photo' ? 'Camera' : 'Edit'} 
                  size={16} 
                  className="text-warning" 
                />
                <h4 className="font-medium text-foreground">{change?.field}</h4>
              </div>
              <span className="text-xs text-muted-foreground">{change?.timestamp}</span>
            </div>

            {change?.type === 'photo' ? (
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Current Photo</p>
                  <div className="w-24 h-24 rounded-lg overflow-hidden">
                    <Image
                      src={profile?.profilePhoto}
                      alt="Current"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Proposed Photo</p>
                  <div className="w-24 h-24 rounded-lg overflow-hidden">
                    <Image
                      src={change?.newValue}
                      alt="Proposed"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Current</p>
                  <p className="text-sm text-foreground p-2 bg-muted rounded">
                    {change?.oldValue}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Proposed</p>
                  <p className="text-sm text-foreground p-2 bg-primary/5 border border-primary/20 rounded">
                    {change?.newValue}
                  </p>
                </div>
              </div>
            )}

            {change?.reason && (
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-1">Reason for change</p>
                <p className="text-sm text-foreground">{change?.reason}</p>
              </div>
            )}

            <div className="flex items-center space-x-2">
              <Button
                variant="default"
                size="sm"
                onClick={() => handleApprove(change?.id)}
                iconName="Check"
                iconPosition="left"
                iconSize={14}
              >
                Approve
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleReject(change?.id)}
                iconName="X"
                iconPosition="left"
                iconSize={14}
              >
                Reject
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  );

  const renderActivity = () => (
    <div className="space-y-4">
      {[
        {
          id: 1,
          type: 'profile_view',
          description: 'Profile viewed by Ahmad M.',
          timestamp: '2 hours ago',
          icon: 'Eye'
        },
        {
          id: 2,
          type: 'match',
          description: 'New match with Fatima K.',
          timestamp: '5 hours ago',
          icon: 'Heart'
        },
        {
          id: 3,
          type: 'message',
          description: 'Sent message to Omar S.',
          timestamp: '1 day ago',
          icon: 'MessageCircle'
        },
        {
          id: 4,
          type: 'profile_update',
          description: 'Updated occupation information',
          timestamp: '2 days ago',
          icon: 'Edit'
        }
      ]?.map((activity) => (
        <div key={activity?.id} className="flex items-center space-x-3 p-3 border border-border rounded-lg">
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
            <Icon name={activity?.icon} size={14} className="text-muted-foreground" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-foreground">{activity?.description}</p>
            <p className="text-xs text-muted-foreground">{activity?.timestamp}</p>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-foreground">Profile Oversight</h2>
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-primary" />
            <span className="text-sm text-muted-foreground">Guardian View</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
          {tabs?.map((tab) => (
            <button
              key={tab?.key}
              onClick={() => setActiveTab(tab?.key)}
              className={`
                flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth flex-1
                ${activeTab === tab?.key
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
              {tab?.badge && (
                <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                  {tab?.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'changes' && renderPendingChanges()}
          {activeTab === 'activity' && renderActivity()}
        </div>
      </div>
    </div>
  );
};

export default ProfileOversightPanel;