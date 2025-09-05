import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PermissionSettings = ({ 
  currentPermissions = {},
  onUpdatePermissions,
  onSaveSettings,
  className = ""
}) => {
  const [permissions, setPermissions] = useState({
    profileVisibility: true,
    chatOversight: true,
    photoApproval: true,
    matchNotifications: true,
    profileChangeApproval: true,
    emergencyContact: true,
    weeklyReports: true,
    ...currentPermissions
  });

  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    sms: false,
    frequency: 'immediate', // immediate, daily, weekly
    quietHours: {
      enabled: true,
      start: '22:00',
      end: '07:00'
    }
  });

  const permissionCategories = [
    {
      title: "Profile Management",
      description: "Control over profile visibility and changes",
      permissions: [
        {
          key: 'profileVisibility',
          label: 'Profile Visibility Control',
          description: 'Approve who can view your ward\'s profile',
          icon: 'Eye'
        },
        {
          key: 'photoApproval',
          label: 'Photo Change Approval',
          description: 'Require approval for profile photo updates',
          icon: 'Camera'
        },
        {
          key: 'profileChangeApproval',
          label: 'Profile Change Approval',
          description: 'Review and approve profile information changes',
          icon: 'Edit'
        }
      ]
    },
    {
      title: "Communication Oversight",
      description: "Monitor and guide conversations",
      permissions: [
        {
          key: 'chatOversight',
          label: 'Chat Monitoring',
          description: 'Monitor conversations for appropriateness',
          icon: 'MessageCircle'
        },
        {
          key: 'matchNotifications',
          label: 'Match Notifications',
          description: 'Receive notifications about new matches',
          icon: 'Heart'
        }
      ]
    },
    {
      title: "Safety & Support",
      description: "Emergency and support features",
      permissions: [
        {
          key: 'emergencyContact',
          label: 'Emergency Contact',
          description: 'Be contacted in case of safety concerns',
          icon: 'Shield'
        },
        {
          key: 'weeklyReports',
          label: 'Weekly Activity Reports',
          description: 'Receive summary of platform activity',
          icon: 'FileText'
        }
      ]
    }
  ];

  const handlePermissionChange = (key, value) => {
    const updatedPermissions = { ...permissions, [key]: value };
    setPermissions(updatedPermissions);
    onUpdatePermissions?.(updatedPermissions);
  };

  const handleNotificationChange = (key, value) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleQuietHoursChange = (key, value) => {
    setNotificationSettings(prev => ({
      ...prev,
      quietHours: {
        ...prev?.quietHours,
        [key]: value
      }
    }));
  };

  const handleSave = () => {
    onSaveSettings?.({
      permissions,
      notifications: notificationSettings
    });
  };

  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Guardian Permissions</h2>
            <p className="text-sm text-muted-foreground">
              Configure your oversight level and notification preferences
            </p>
          </div>
          <Button
            variant="default"
            onClick={handleSave}
            iconName="Save"
            iconPosition="left"
            iconSize={16}
          >
            Save Settings
          </Button>
        </div>

        <div className="space-y-8">
          {/* Permission Categories */}
          {permissionCategories?.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-4">
              <div>
                <h3 className="font-medium text-foreground">{category?.title}</h3>
                <p className="text-sm text-muted-foreground">{category?.description}</p>
              </div>

              <div className="space-y-3">
                {category?.permissions?.map((permission) => (
                  <div key={permission?.key} className="flex items-start space-x-4 p-4 border border-border rounded-lg">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={permission?.icon} size={18} className="text-primary" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-foreground">{permission?.label}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {permission?.description}
                          </p>
                        </div>
                        
                        <label className="relative inline-flex items-center cursor-pointer ml-4">
                          <input
                            type="checkbox"
                            checked={permissions?.[permission?.key]}
                            onChange={(e) => handlePermissionChange(permission?.key, e?.target?.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Notification Settings */}
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-foreground">Notification Preferences</h3>
              <p className="text-sm text-muted-foreground">
                Choose how and when you want to receive notifications
              </p>
            </div>

            <div className="space-y-4">
              {/* Notification Methods */}
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-medium text-foreground mb-3">Notification Methods</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon name="Mail" size={18} className="text-muted-foreground" />
                      <div>
                        <span className="text-sm font-medium text-foreground">Email Notifications</span>
                        <p className="text-xs text-muted-foreground">Receive updates via email</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings?.email}
                        onChange={(e) => handleNotificationChange('email', e?.target?.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon name="Smartphone" size={18} className="text-muted-foreground" />
                      <div>
                        <span className="text-sm font-medium text-foreground">SMS Notifications</span>
                        <p className="text-xs text-muted-foreground">Receive urgent updates via SMS</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings?.sms}
                        onChange={(e) => handleNotificationChange('sms', e?.target?.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Notification Frequency */}
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-medium text-foreground mb-3">Notification Frequency</h4>
                <div className="space-y-2">
                  {[
                    { value: 'immediate', label: 'Immediate', description: 'Get notified right away' },
                    { value: 'daily', label: 'Daily Summary', description: 'Once per day digest' },
                    { value: 'weekly', label: 'Weekly Summary', description: 'Weekly activity report' }
                  ]?.map((option) => (
                    <label key={option?.value} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="frequency"
                        value={option?.value}
                        checked={notificationSettings?.frequency === option?.value}
                        onChange={(e) => handleNotificationChange('frequency', e?.target?.value)}
                        className="w-4 h-4 text-primary bg-card border-border focus:ring-primary"
                      />
                      <div>
                        <span className="text-sm font-medium text-foreground">{option?.label}</span>
                        <p className="text-xs text-muted-foreground">{option?.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Quiet Hours */}
              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-foreground">Quiet Hours</h4>
                    <p className="text-sm text-muted-foreground">
                      Pause non-urgent notifications during these hours
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notificationSettings?.quietHours?.enabled}
                      onChange={(e) => handleQuietHoursChange('enabled', e?.target?.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>

                {notificationSettings?.quietHours?.enabled && (
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <label className="block text-xs text-muted-foreground mb-1">Start Time</label>
                      <input
                        type="time"
                        value={notificationSettings?.quietHours?.start}
                        onChange={(e) => handleQuietHoursChange('start', e?.target?.value)}
                        className="w-full px-3 py-2 text-sm border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs text-muted-foreground mb-1">End Time</label>
                      <input
                        type="time"
                        value={notificationSettings?.quietHours?.end}
                        onChange={(e) => handleQuietHoursChange('end', e?.target?.value)}
                        className="w-full px-3 py-2 text-sm border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground mb-1">Important Notice</h4>
                <p className="text-sm text-muted-foreground">
                  Guardian oversight is designed to provide guidance while respecting privacy. 
                  All monitoring activities are logged and transparent to your ward. 
                  Changes to these settings will be communicated to them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PermissionSettings;