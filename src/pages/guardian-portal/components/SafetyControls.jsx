import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SafetyControls = ({ 
  safetySettings = {},
  onUpdateSettings,
  onReportConcern,
  onContactSupport,
  className = ""
}) => {
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportType, setReportType] = useState('');
  const [reportDescription, setReportDescription] = useState('');

  const safetyFeatures = [
    {
      id: 'profile_verification',
      title: 'Profile Verification',
      description: 'Require verification for profiles your ward interacts with',
      icon: 'ShieldCheck',
      enabled: safetySettings?.profileVerification || true,
      type: 'toggle'
    },
    {
      id: 'location_sharing',
      title: 'Location Sharing Control',
      description: 'Manage how location information is shared',
      icon: 'MapPin',
      enabled: safetySettings?.locationSharing || false,
      type: 'toggle'
    },
    {
      id: 'meeting_notifications',
      title: 'Meeting Notifications',
      description: 'Get notified when meetings are planned',
      icon: 'Calendar',
      enabled: safetySettings?.meetingNotifications || true,
      type: 'toggle'
    },
    {
      id: 'emergency_contacts',
      title: 'Emergency Contacts',
      description: 'Maintain updated emergency contact information',
      icon: 'Phone',
      enabled: true,
      type: 'info'
    }
  ];

  const reportTypes = [
    { value: 'inappropriate_behavior', label: 'Inappropriate Behavior' },
    { value: 'safety_concern', label: 'Safety Concern' },
    { value: 'harassment', label: 'Harassment' },
    { value: 'fake_profile', label: 'Fake Profile' },
    { value: 'technical_issue', label: 'Technical Issue' },
    { value: 'other', label: 'Other' }
  ];

  const emergencyContacts = [
    {
      id: 1,
      name: 'Ahmad Hassan',
      relationship: 'Father',
      phone: '+65 9123 4567',
      email: 'ahmad.hassan@email.com',
      primary: true
    },
    {
      id: 2,
      name: 'Fatima Hassan',
      relationship: 'Mother',
      phone: '+65 9234 5678',
      email: 'fatima.hassan@email.com',
      primary: false
    }
  ];

  const handleToggleSetting = (settingId, value) => {
    onUpdateSettings?.({
      ...safetySettings,
      [settingId]: value
    });
  };

  const handleSubmitReport = () => {
    if (reportType && reportDescription?.trim()) {
      onReportConcern?.({
        type: reportType,
        description: reportDescription,
        timestamp: new Date()?.toISOString()
      });
      setShowReportModal(false);
      setReportType('');
      setReportDescription('');
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Safety Controls</h2>
            <p className="text-sm text-muted-foreground">
              Manage safety features and emergency protocols
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowReportModal(true)}
              iconName="Flag"
              iconPosition="left"
              iconSize={14}
            >
              Report Concern
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={onContactSupport}
              iconName="MessageCircle"
              iconPosition="left"
              iconSize={14}
            >
              Contact Support
            </Button>
          </div>
        </div>

        <div className="space-y-8">
          {/* Safety Features */}
          <div className="space-y-4">
            <h3 className="font-medium text-foreground">Safety Features</h3>
            
            <div className="space-y-3">
              {safetyFeatures?.map((feature) => (
                <div key={feature?.id} className="flex items-start space-x-4 p-4 border border-border rounded-lg">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={feature?.icon} size={18} className="text-primary" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">{feature?.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {feature?.description}
                        </p>
                      </div>
                      
                      {feature?.type === 'toggle' && (
                        <label className="relative inline-flex items-center cursor-pointer ml-4">
                          <input
                            type="checkbox"
                            checked={feature?.enabled}
                            onChange={(e) => handleToggleSetting(feature?.id, e?.target?.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      )}
                      
                      {feature?.type === 'info' && (
                        <Button
                          variant="ghost"
                          size="xs"
                          iconName="Settings"
                          iconSize={14}
                        >
                          Manage
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-foreground">Emergency Contacts</h3>
              <Button
                variant="outline"
                size="sm"
                iconName="Plus"
                iconPosition="left"
                iconSize={14}
              >
                Add Contact
              </Button>
            </div>
            
            <div className="space-y-3">
              {emergencyContacts?.map((contact) => (
                <div key={contact?.id} className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                  <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon name="User" size={18} className="text-success" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium text-foreground">{contact?.name}</h4>
                          {contact?.primary && (
                            <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                              Primary
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{contact?.relationship}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <div className="flex items-center space-x-1">
                            <Icon name="Phone" size={12} className="text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{contact?.phone}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Icon name="Mail" size={12} className="text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{contact?.email}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="xs"
                          iconName="Edit"
                          iconSize={14}
                        />
                        <Button
                          variant="ghost"
                          size="xs"
                          iconName="Phone"
                          iconSize={14}
                          className="text-success hover:text-success-foreground hover:bg-success"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Safety Guidelines */}
          <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={16} className="text-warning mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground mb-2">Safety Guidelines</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Always meet in public places for initial meetings</li>
                  <li>• Inform family members about meeting plans</li>
                  <li>• Trust your instincts if something feels wrong</li>
                  <li>• Keep personal information private until trust is established</li>
                  <li>• Report any inappropriate behavior immediately</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="p-4 h-auto flex-col space-y-2"
              onClick={() => setShowReportModal(true)}
            >
              <Icon name="Flag" size={24} className="text-error" />
              <div className="text-center">
                <p className="font-medium text-foreground">Report Issue</p>
                <p className="text-xs text-muted-foreground">Flag inappropriate behavior</p>
              </div>
            </Button>

            <Button
              variant="outline"
              className="p-4 h-auto flex-col space-y-2"
              onClick={onContactSupport}
            >
              <Icon name="MessageCircle" size={24} className="text-primary" />
              <div className="text-center">
                <p className="font-medium text-foreground">Contact Support</p>
                <p className="text-xs text-muted-foreground">Get help from our team</p>
              </div>
            </Button>

            <Button
              variant="outline"
              className="p-4 h-auto flex-col space-y-2"
            >
              <Icon name="Phone" size={24} className="text-success" />
              <div className="text-center">
                <p className="font-medium text-foreground">Emergency Call</p>
                <p className="text-xs text-muted-foreground">Quick access to help</p>
              </div>
            </Button>
          </div>
        </div>
      </div>
      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Report Concern</h3>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => setShowReportModal(false)}
                  iconName="X"
                  iconSize={16}
                />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Type of Concern
                  </label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e?.target?.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select concern type</option>
                    {reportTypes?.map((type) => (
                      <option key={type?.value} value={type?.value}>
                        {type?.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Description
                  </label>
                  <textarea
                    value={reportDescription}
                    onChange={(e) => setReportDescription(e?.target?.value)}
                    placeholder="Please provide details about your concern..."
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>

                <div className="flex items-center space-x-3 pt-4">
                  <Button
                    variant="default"
                    onClick={handleSubmitReport}
                    disabled={!reportType || !reportDescription?.trim()}
                    iconName="Send"
                    iconPosition="left"
                    iconSize={14}
                    className="flex-1"
                  >
                    Submit Report
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowReportModal(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SafetyControls;