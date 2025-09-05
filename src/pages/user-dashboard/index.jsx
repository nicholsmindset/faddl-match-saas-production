import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WelcomeHeader from './components/WelcomeHeader';
import MembershipStatusCard from './components/MembershipStatusCard';
import ProfileCompletenessCard from './components/ProfileCompletenessCard';
import PersonalGoalsCard from './components/PersonalGoalsCard';
import RecentActivityFeed from './components/RecentActivityFeed';
import QuickActionsCard from './components/QuickActionsCard';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [currentTime] = useState(new Date('2025-09-05T06:32:45.222571'));

  // Mock user data
  const [user] = useState({
    id: 'user_123',
    name: 'Fatima Al-Zahra',
    displayName: 'Fatima',
    email: 'fatima.alzahra@email.com',
    membershipTier: 'basic', // 'basic' or 'premium'
    isPremium: false,
    isOnline: true,
    lastLoginDate: new Date('2025-09-04T18:30:00'),
    stats: {
      profileViews: 24,
      matches: 3,
      conversations: 1
    }
  });

  // Mock daily limits
  const [dailyLimits] = useState({
    profileViews: {
      used: 3,
      limit: 5
    },
    messages: {
      used: 1,
      limit: 3
    }
  });

  // Mock profile data
  const [profileData] = useState({
    name: 'Fatima Al-Zahra',
    age: 32,
    location: 'Singapore',
    occupation: 'Software Engineer',
    sect: 'Sunni',
    religiosity: 'Practicing',
    prayerFrequency: 'Five times daily',
    hijabPreference: 'Yes',
    familyType: 'Nuclear',
    siblings: '2 sisters',
    parentStatus: 'Both alive',
    familyValues: 'Traditional Islamic values',
    ageRange: '28-38',
    locationPreference: 'Singapore',
    educationPreference: 'University degree',
    occupationPreference: 'Professional',
    profilePhoto: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400',
    additionalPhotos: []
  });

  // Mock personal goals
  const [goals] = useState([
    {
      id: 'goal_1',
      type: 'marriage_timeline',
      title: 'Find Life Partner',
      description: 'Connect with compatible matches for marriage within 6 months',
      currentProgress: 2,
      targetValue: 5,
      unit: 'meaningful connections',
      deadline: '2026-03-05',
      status: 'active'
    },
    {
      id: 'goal_2',
      type: 'profile_improvement',
      title: 'Complete Profile',
      description: 'Achieve 100% profile completeness for better visibility',
      currentProgress: 85,
      targetValue: 100,
      unit: '% complete',
      deadline: '2025-09-15',
      status: 'active'
    },
    {
      id: 'goal_3',
      type: 'communication',
      title: 'Active Conversations',
      description: 'Maintain regular communication with potential matches',
      currentProgress: 1,
      targetValue: 3,
      unit: 'active chats',
      deadline: '2025-10-01',
      status: 'active'
    }
  ]);

  // Mock recent activities
  const [activities] = useState([
    {
      id: 'activity_1',
      type: 'profile_view',
      title: 'Profile Viewed',
      description: 'Ahmad Rahman viewed your profile',
      profileId: 'profile_123',
      profileName: 'Ahmad Rahman',
      profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      timestamp: new Date('2025-09-05T05:15:00'),
      read: false
    },
    {
      id: 'activity_2',
      type: 'chat_request',
      title: 'New Chat Request',
      description: 'You received a chat request from Yusuf Hassan',
      profileId: 'profile_456',
      profileName: 'Yusuf Hassan',
      profilePhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      chatId: 'chat_789',
      timestamp: new Date('2025-09-04T20:30:00'),
      read: false
    },
    {
      id: 'activity_3',
      type: 'match',
      title: 'New Match',
      description: 'You have a new match with Mariam Abdullah',
      profileId: 'profile_789',
      profileName: 'Mariam Abdullah',
      profilePhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      timestamp: new Date('2025-09-04T16:45:00'),
      read: true
    },
    {
      id: 'activity_4',
      type: 'guardian_activity',
      title: 'Guardian Review',
      description: 'Your guardian reviewed your recent chat conversations',
      timestamp: new Date('2025-09-04T14:20:00'),
      read: true
    },
    {
      id: 'activity_5',
      type: 'membership',
      title: 'Membership Reminder',
      description: 'Upgrade to Premium to unlock unlimited profile views',
      timestamp: new Date('2025-09-04T10:00:00'),
      read: true
    }
  ]);

  // Mock guardian status
  const [guardianStatus] = useState({
    isGuardian: false,
    hasGuardianAccess: true,
    guardianName: 'Amina Al-Zahra (Mother)',
    invitationStatus: 'accepted',
    canInviteGuardian: false
  });

  const handleUpgrade = (currentTier) => {
    console.log('Upgrading from:', currentTier);
    navigate('/membership-management');
  };

  const handleImproveProfile = (sectionKey) => {
    console.log('Improving profile section:', sectionKey);
    navigate('/onboarding-wizard', { state: { section: sectionKey } });
  };

  const handleUpdateGoal = (goalId, progress) => {
    console.log('Updating goal:', goalId, 'with progress:', progress);
    // In real app, update goal progress
  };

  const handleCreateGoal = () => {
    console.log('Creating new goal');
    // In real app, open goal creation modal
  };

  const handleActivityClick = (activity) => {
    console.log('Activity clicked:', activity);
    // Handle activity-specific navigation
  };

  const handleActionClick = (actionId, action) => {
    console.log('Quick action clicked:', actionId, action);
    // Handle quick action clicks
  };

  useEffect(() => {
    // Set page title
    document.title = 'Dashboard - FADDL MATCH';
    
    // Mark user as active
    console.log('User dashboard loaded for:', user?.name);
  }, [user?.name]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Welcome Header */}
        <WelcomeHeader 
          user={user} 
          currentTime={currentTime} 
        />

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Membership Status */}
            <MembershipStatusCard
              user={user}
              dailyLimits={dailyLimits}
              onUpgrade={handleUpgrade}
            />

            {/* Personal Goals */}
            <PersonalGoalsCard
              goals={goals}
              onUpdateGoal={handleUpdateGoal}
              onCreateGoal={handleCreateGoal}
            />

            {/* Recent Activity Feed */}
            <RecentActivityFeed
              activities={activities}
              guardianStatus={guardianStatus}
              onActivityClick={handleActivityClick}
            />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Profile Completeness */}
            <ProfileCompletenessCard
              profileData={profileData}
              onImprove={handleImproveProfile}
            />

            {/* Quick Actions */}
            <QuickActionsCard
              user={user}
              dailyLimits={dailyLimits}
              onActionClick={handleActionClick}
            />
          </div>
        </div>

        {/* Mobile-specific bottom spacing */}
        <div className="h-6 lg:hidden"></div>
      </div>
    </div>
  );
};

export default UserDashboard;