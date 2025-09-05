import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProfilePhotoGallery from './components/ProfilePhotoGallery';
import BasicInfoSection from './components/BasicInfoSection';
import ReligiousInfoSection from './components/ReligiousInfoSection';
import FamilyInfoSection from './components/FamilyInfoSection';
import CompatibilityPanel from './components/CompatibilityPanel';
import ActionButtons from './components/ActionButtons';
import GuardianOverviewSection from './components/GuardianOverviewSection';

const ProfileDetails = () => {
  const navigate = useNavigate();
  const { profileId } = useParams();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  // Mock current user data
  const mockCurrentUser = {
    id: "current-user-123",
    name: "Sarah Ahmad",
    membershipTier: "basic", // basic, premium, elite
    dailyLimits: {
      profileViews: { used: 3, limit: 5 },
      chatRequests: { used: 1, limit: 3 }
    }
  };

  // Mock profile data
  const mockProfile = {
    id: profileId || "profile-456",
    name: "Amira Hassan",
    age: 32,
    location: "Singapore",
    occupation: "Software Engineer",
    education: "Master\'s in Computer Science",
    maritalStatus: "Divorced",
    children: 1,
    languages: ["English", "Malay", "Arabic"],
    height: "165 cm",
    ethnicity: "Malay",
    photos: [
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face"
    ],
    religiousInfo: {
      sect: "Sunni",
      religiosity: "Moderately Religious",
      prayerFrequency: "5 times daily",
      hijabPreference: "Wears hijab",
      halalObservance: "Strictly halal",
      islamicEducation: "Basic Islamic studies",
      mosqueeAttendance: "Weekly",
      quranReading: "Daily"
    },
    familyInfo: {
      familyType: "Nuclear family",
      siblings: 2,
      parentStatus: "Both parents alive",
      familyValues: `Our family values center around Islamic principles, mutual respect, and supporting each other through life's challenges. We believe in maintaining strong family bonds while respecting individual growth and decisions.`,
      guardianInvolvement: "Moderately involved",
      culturalBackground: "Malay-Singaporean",
      familyLocation: "Singapore",
      dependents: 1
    },
    guardianInfo: {
      guardianInvolvement: "Moderately involved",
      guardianName: "Ahmad Hassan (Father)",
      guardianRelation: "Father",
      approvalRequired: true,
      familyOversight: true
    },
    lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    joinedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
    verified: true
  };

  useEffect(() => {
    // Simulate loading profile data
    const loadProfile = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProfile(mockProfile);
        setCurrentUser(mockCurrentUser);
      } catch (error) {
        console.error('Error loading profile:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [profileId]);

  const handleSendChatRequest = (profileId) => {
    console.log('Sending chat request to:', profileId);
    // Handle chat request logic
  };

  const handleReportProfile = (profileId, reason) => {
    console.log('Reporting profile:', profileId, 'Reason:', reason);
    // Handle report logic
  };

  const handleAddToFavorites = (profileId, isFavorited) => {
    console.log('Toggle favorite for:', profileId, 'Favorited:', isFavorited);
    // Handle favorites logic
  };

  const handleShareProfile = (profileId) => {
    console.log('Sharing profile:', profileId);
    // Handle share logic
  };

  const handleBackToBrowse = () => {
    navigate('/profile-browse');
  };

  const formatLastActive = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 60) return `Active ${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `Active ${Math.floor(diffInMinutes / 60)}h ago`;
    return `Active ${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-96 bg-muted rounded-lg"></div>
                <div className="h-64 bg-muted rounded-lg"></div>
                <div className="h-64 bg-muted rounded-lg"></div>
              </div>
              <div className="space-y-6">
                <div className="h-64 bg-muted rounded-lg"></div>
                <div className="h-48 bg-muted rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Icon name="AlertCircle" size={48} className="text-error mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">Profile Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The profile you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={handleBackToBrowse} iconName="ArrowLeft" iconPosition="left">
            Back to Browse
          </Button>
        </div>
      </div>
    );
  }

  const isBlurred = currentUser?.membershipTier === 'basic';

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handleBackToBrowse}
              iconName="ArrowLeft"
              iconPosition="left"
              iconSize={16}
            >
              Back to Browse
            </Button>
            <div className="hidden md:block">
              <h1 className="text-2xl font-bold text-foreground">Profile Details</h1>
              <p className="text-sm text-muted-foreground">
                {formatLastActive(profile?.lastActive)} • Joined {new Date(profile.joinedDate)?.toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Verification Badge */}
          {profile?.verified && (
            <div className="flex items-center space-x-1 px-3 py-1 bg-success/10 border border-success/20 rounded-full">
              <Icon name="CheckCircle" size={14} className="text-success" />
              <span className="text-xs font-medium text-success">Verified</span>
            </div>
          )}
        </div>

        {/* Mobile Header */}
        <div className="md:hidden mb-6">
          <h1 className="text-xl font-bold text-foreground">Profile Details</h1>
          <p className="text-sm text-muted-foreground">
            {formatLastActive(profile?.lastActive)}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Photo Gallery */}
            <ProfilePhotoGallery
              photos={profile?.photos}
              membershipTier={currentUser?.membershipTier}
              isBlurred={isBlurred}
            />

            {/* Basic Information */}
            <BasicInfoSection profile={profile} />

            {/* Religious Information */}
            <ReligiousInfoSection profile={profile} />

            {/* Family Information */}
            <FamilyInfoSection profile={profile} />

            {/* Guardian Overview */}
            <GuardianOverviewSection 
              profile={profile} 
              currentUser={currentUser} 
            />
          </div>

          {/* Right Column - Compatibility & Actions */}
          <div className="space-y-6">
            {/* Action Buttons */}
            <ActionButtons
              profile={profile}
              currentUser={currentUser}
              onSendChatRequest={handleSendChatRequest}
              onReportProfile={handleReportProfile}
              onAddToFavorites={handleAddToFavorites}
              onShareProfile={handleShareProfile}
            />

            {/* Compatibility Panel */}
            <CompatibilityPanel
              profile={profile}
              currentUser={currentUser}
            />

            {/* Safety Notice */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Shield" size={18} className="text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Safety First</h3>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>• Always meet in public places for initial meetings</p>
                <p>• Involve family members in your matrimonial journey</p>
                <p>• Report any suspicious or inappropriate behavior</p>
                <p>• Take time to get to know each other properly</p>
              </div>
            </div>

            {/* Islamic Guidance */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="BookOpen" size={18} className="text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Islamic Guidance</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                "And among His signs is that He created for you mates from among yourselves, 
                that you may dwell in tranquility with them, and He has put love and mercy between your hearts." 
                - Quran 30:21
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetails;