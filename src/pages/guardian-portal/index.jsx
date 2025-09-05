import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all components
import GuardianHeader from './components/GuardianHeader';
import ProfileOversightPanel from './components/ProfileOversightPanel';
import ChatOversightPanel from './components/ChatOversightPanel';
import PermissionSettings from './components/PermissionSettings';
import ActivityTracker from './components/ActivityTracker';
import SafetyControls from './components/SafetyControls';

const GuardianPortal = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [guardianData, setGuardianData] = useState({});
  const [wardData, setWardData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Mock guardian and ward data
  const mockGuardianData = {
    id: 1,
    name: "Ahmad Hassan",
    relationship: "Father",
    email: "ahmad.hassan@email.com",
    phone: "+65 9123 4567",
    permissions: {
      profileVisibility: true,
      chatOversight: true,
      photoApproval: true,
      matchNotifications: true,
      profileChangeApproval: true,
      emergencyContact: true,
      weeklyReports: true
    },
    joinedDate: "2024-01-15"
  };

  const mockWardData = {
    id: 1,
    name: "Aisha Rahman",
    relationship: "Daughter",
    age: 28,
    profileStatus: "active",
    lastActive: "2 hours ago",
    profileCompleteness: 85,
    membershipTier: "premium"
  };

  const tabs = [
    { 
      key: 'overview', 
      label: 'Overview', 
      icon: 'LayoutDashboard',
      description: 'General oversight and activity summary'
    },
    { 
      key: 'profile', 
      label: 'Profile', 
      icon: 'User',
      description: 'Profile management and approval'
    },
    { 
      key: 'chats', 
      label: 'Chats', 
      icon: 'MessageCircle',
      description: 'Communication oversight'
    },
    { 
      key: 'activity', 
      label: 'Activity', 
      icon: 'Activity',
      description: 'Platform engagement tracking'
    },
    { 
      key: 'safety', 
      label: 'Safety', 
      icon: 'Shield',
      description: 'Safety controls and emergency features'
    },
    { 
      key: 'settings', 
      label: 'Settings', 
      icon: 'Settings',
      description: 'Permission and notification settings'
    }
  ];

  useEffect(() => {
    // Simulate loading guardian and ward data
    const loadData = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setGuardianData(mockGuardianData);
      setWardData(mockWardData);
      setIsLoading(false);
    };

    loadData();
  }, []);

  const handleSwitchWard = () => {
    // Handle switching between multiple wards if applicable
    console.log('Switch ward functionality');
  };

  const handleExitGuardianMode = () => {
    // Navigate back to user dashboard or login
    navigate('/user-dashboard');
  };

  const handleViewFullProfile = () => {
    // Navigate to full profile view
    navigate('/profile-details');
  };

  const handleApproveChange = (changeId) => {
    console.log('Approve change:', changeId);
    // Handle approval logic
  };

  const handleRejectChange = (changeId) => {
    console.log('Reject change:', changeId);
    // Handle rejection logic
  };

  const handleViewConversation = (conversation) => {
    console.log('View conversation:', conversation);
    // Navigate to chat interface with guardian view
    navigate('/chat-interface');
  };

  const handleSetChatPermissions = () => {
    setActiveTab('settings');
  };

  const handleUpdatePermissions = (permissions) => {
    setGuardianData(prev => ({
      ...prev,
      permissions
    }));
  };

  const handleSaveSettings = (settings) => {
    console.log('Save settings:', settings);
    // Handle settings save
  };

  const handleGenerateReport = (period) => {
    console.log('Generate report for period:', period);
    // Handle report generation
  };

  const handleExportData = (period) => {
    console.log('Export data for period:', period);
    // Handle data export
  };

  const handleReportConcern = (report) => {
    console.log('Report concern:', report);
    // Handle concern reporting
  };

  const handleContactSupport = () => {
    console.log('Contact support');
    // Handle support contact
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="User" size={24} className="text-primary" />
                  <h3 className="font-semibold text-foreground">Profile Status</h3>
                </div>
                <p className="text-2xl font-bold text-primary mb-2">{wardData?.profileCompleteness}%</p>
                <p className="text-sm text-muted-foreground">Profile Complete</p>
                <div className="mt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleViewFullProfile}
                    iconName="ExternalLink"
                    iconPosition="right"
                    iconSize={14}
                  >
                    View Profile
                  </Button>
                </div>
              </div>

              <div className="p-6 bg-success/5 border border-success/20 rounded-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="MessageCircle" size={24} className="text-success" />
                  <h3 className="font-semibold text-foreground">Active Chats</h3>
                </div>
                <p className="text-2xl font-bold text-success mb-2">3</p>
                <p className="text-sm text-muted-foreground">Conversations</p>
                <div className="mt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab('chats')}
                    iconName="ArrowRight"
                    iconPosition="right"
                    iconSize={14}
                  >
                    View Chats
                  </Button>
                </div>
              </div>

              <div className="p-6 bg-warning/5 border border-warning/20 rounded-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="Clock" size={24} className="text-warning" />
                  <h3 className="font-semibold text-foreground">Last Active</h3>
                </div>
                <p className="text-lg font-bold text-warning mb-2">{wardData?.lastActive}</p>
                <p className="text-sm text-muted-foreground">Platform Activity</p>
                <div className="mt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab('activity')}
                    iconName="BarChart3"
                    iconPosition="right"
                    iconSize={14}
                  >
                    View Activity
                  </Button>
                </div>
              </div>
            </div>
            {/* Recent Activity Summary */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-4">Recent Activity Summary</h3>
              <div className="space-y-3">
                {[
                  { icon: 'Heart', text: 'New match with Omar S.', time: '2 hours ago', type: 'positive' },
                  { icon: 'MessageCircle', text: 'Sent message to Ahmad M.', time: '4 hours ago', type: 'normal' },
                  { icon: 'Eye', text: 'Profile viewed by 3 people', time: '1 day ago', type: 'normal' },
                  { icon: 'Edit', text: 'Updated occupation information', time: '2 days ago', type: 'normal' }
                ]?.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                    <Icon 
                      name={activity?.icon} 
                      size={16} 
                      className={activity?.type === 'positive' ? 'text-success' : 'text-muted-foreground'} 
                    />
                    <span className="text-sm text-foreground flex-1">{activity?.text}</span>
                    <span className="text-xs text-muted-foreground">{activity?.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'profile':
        return (
          <ProfileOversightPanel
            onApproveChange={handleApproveChange}
            onRejectChange={handleRejectChange}
            onViewFullProfile={handleViewFullProfile}
          />
        );

      case 'chats':
        return (
          <ChatOversightPanel
            onViewConversation={handleViewConversation}
            onSetChatPermissions={handleSetChatPermissions}
          />
        );

      case 'activity':
        return (
          <ActivityTracker
            onGenerateReport={handleGenerateReport}
            onExportData={handleExportData}
          />
        );

      case 'safety':
        return (
          <SafetyControls
            safetySettings={guardianData?.permissions}
            onUpdateSettings={handleUpdatePermissions}
            onReportConcern={handleReportConcern}
            onContactSupport={handleContactSupport}
          />
        );

      case 'settings':
        return (
          <PermissionSettings
            currentPermissions={guardianData?.permissions}
            onUpdatePermissions={handleUpdatePermissions}
            onSaveSettings={handleSaveSettings}
          />
        );

      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Shield" size={24} className="text-primary animate-pulse" />
          </div>
          <h2 className="text-lg font-semibold text-foreground mb-2">Loading Guardian Portal</h2>
          <p className="text-sm text-muted-foreground">Preparing your oversight dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Guardian Header */}
      <GuardianHeader
        guardianInfo={guardianData}
        wardInfo={wardData}
        onSwitchWard={handleSwitchWard}
        onExitGuardianMode={handleExitGuardianMode}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-card border border-border rounded-lg p-4 sticky top-24">
              <h3 className="font-medium text-foreground mb-4">Guardian Tools</h3>
              <nav className="space-y-2">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.key}
                    onClick={() => setActiveTab(tab?.key)}
                    className={`
                      w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-smooth
                      ${activeTab === tab?.key
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }
                    `}
                  >
                    <Icon name={tab?.icon} size={18} />
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium block">{tab?.label}</span>
                      <span className="text-xs opacity-75 block truncate">
                        {tab?.description}
                      </span>
                    </div>
                  </button>
                ))}
              </nav>

              {/* Quick Actions */}
              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="font-medium text-foreground mb-3">Quick Actions</h4>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={handleContactSupport}
                    iconName="MessageCircle"
                    iconPosition="left"
                    iconSize={14}
                  >
                    Contact Support
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={() => handleGenerateReport('week')}
                    iconName="FileText"
                    iconPosition="left"
                    iconSize={14}
                  >
                    Generate Report
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {tabs?.find(tab => tab?.key === activeTab)?.label}
              </h1>
              <p className="text-muted-foreground">
                {tabs?.find(tab => tab?.key === activeTab)?.description}
              </p>
            </div>

            {renderTabContent()}
          </div>
        </div>
      </div>
      {/* Islamic Values Notice */}
      <div className="bg-primary/5 border-t border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <Icon name="Heart" size={20} className="text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Guardian oversight is conducted with Islamic values and family respect
              </p>
              <p className="text-xs text-muted-foreground">
                All monitoring activities are transparent and designed to support, not restrict, your ward's matrimonial journey
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuardianPortal;