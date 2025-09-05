import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FilterPanel from './components/FilterPanel';
import SortControls from './components/SortControls';
import ProfileGrid from './components/ProfileGrid';
import SearchBar from './components/SearchBar';
import UsageLimitBanner from './components/UsageLimitBanner';
import PremiumUpgradeModal from './components/PremiumUpgradeModal';

const ProfileBrowse = () => {
  const navigate = useNavigate();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [searchQuery, setSearchQuery] = useState('');
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [upgradeModalTrigger, setUpgradeModalTrigger] = useState('limit_reached');
  const [isLoading, setIsLoading] = useState(false);

  // Mock user data
  const currentUser = {
    id: 'user_123',
    name: 'Amira Hassan',
    isPremium: false,
    membershipTier: 'basic'
  };

  // Mock daily limits
  const dailyLimits = {
    profileViews: {
      used: 4,
      limit: 5
    },
    chatRequests: {
      used: 2,
      limit: 3
    }
  };

  // Mock filters state
  const [filters, setFilters] = useState({
    ageRange: '',
    location: [],
    education: [],
    religiosity: [],
    hasChildren: null,
    acceptsChildren: null,
    marriageGoals: []
  });

  // Mock profiles data
  const mockProfiles = [
    {
      id: 'profile_001',
      displayName: 'Fatima Al-Zahra',
      age: 32,
      location: 'Central Singapore',
      education: "Bachelor\'s Degree",
      occupation: 'Teacher',
      religiosity: 'Practicing',
      hasChildren: true,
      marriageGoal: 'Companionship',
      profilePhoto: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      isOnline: true,
      lastActive: new Date(Date.now() - 30 * 60 * 1000),
      compatibility: 92
    },
    {
      id: 'profile_002',
      displayName: 'Khadijah Rahman',
      age: 28,
      location: 'East Singapore',
      education: "Master\'s Degree",
      occupation: 'Healthcare Professional',
      religiosity: 'Moderate',
      hasChildren: false,
      marriageGoal: 'Building Family',
      profilePhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      isOnline: false,
      lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000),
      compatibility: 87
    },
    {
      id: 'profile_003',
      displayName: 'Aisha Malik',
      age: 35,
      location: 'North Singapore',
      education: 'Diploma',
      occupation: 'Business Owner',
      religiosity: 'Conservative',
      hasChildren: true,
      marriageGoal: 'Spiritual Partnership',
      profilePhoto: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face',
      isOnline: true,
      lastActive: new Date(Date.now() - 15 * 60 * 1000),
      compatibility: 84
    },
    {
      id: 'profile_004',
      displayName: 'Mariam Abdullah',
      age: 29,
      location: 'West Singapore',
      education: "Bachelor\'s Degree",
      occupation: 'Engineer',
      religiosity: 'Practicing',
      hasChildren: false,
      marriageGoal: 'Mutual Support',
      profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      isOnline: false,
      lastActive: new Date(Date.now() - 4 * 60 * 60 * 1000),
      compatibility: 89
    },
    {
      id: 'profile_005',
      displayName: 'Zainab Ibrahim',
      age: 31,
      location: 'South Singapore',
      education: 'Professional Certification',
      occupation: 'Counselor',
      religiosity: 'Moderate',
      hasChildren: true,
      marriageGoal: 'Companionship',
      profilePhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
      isOnline: true,
      lastActive: new Date(Date.now() - 45 * 60 * 1000),
      compatibility: 91
    },
    {
      id: 'profile_006',
      displayName: 'Hafsa Yusuf',
      age: 27,
      location: 'Northeast Singapore',
      education: "Master\'s Degree",
      occupation: 'Researcher',
      religiosity: 'Liberal',
      hasChildren: false,
      marriageGoal: 'Building Family',
      profilePhoto: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face',
      isOnline: false,
      lastActive: new Date(Date.now() - 6 * 60 * 60 * 1000),
      compatibility: 78
    }
  ];

  const [profiles, setProfiles] = useState(mockProfiles);
  const [filteredProfiles, setFilteredProfiles] = useState(mockProfiles);

  // Filter and sort profiles
  useEffect(() => {
    let filtered = [...profiles];

    // Apply search filter
    if (searchQuery?.trim()) {
      filtered = filtered?.filter(profile =>
        profile?.displayName?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        profile?.location?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        profile?.occupation?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply filters
    if (filters?.ageRange) {
      const [minAge, maxAge] = filters?.ageRange?.includes('+') 
        ? [parseInt(filters?.ageRange), 100]
        : filters?.ageRange?.split('-')?.map(Number);
      filtered = filtered?.filter(profile => 
        profile?.age >= minAge && profile?.age <= maxAge
      );
    }

    if (filters?.location?.length > 0) {
      filtered = filtered?.filter(profile =>
        filters?.location?.some(loc => profile?.location?.toLowerCase()?.includes(loc?.toLowerCase()))
      );
    }

    if (filters?.education?.length > 0) {
      filtered = filtered?.filter(profile =>
        filters?.education?.some(edu => profile?.education?.toLowerCase()?.includes(edu?.toLowerCase()))
      );
    }

    if (filters?.religiosity?.length > 0) {
      filtered = filtered?.filter(profile =>
        filters?.religiosity?.includes(profile?.religiosity?.toLowerCase())
      );
    }

    if (filters?.hasChildren !== null) {
      filtered = filtered?.filter(profile => profile?.hasChildren === filters?.hasChildren);
    }

    if (filters?.marriageGoals?.length > 0) {
      filtered = filtered?.filter(profile =>
        filters?.marriageGoals?.some(goal => 
          profile?.marriageGoal?.toLowerCase()?.includes(goal?.toLowerCase())
        )
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'compatibility':
        filtered?.sort((a, b) => (b?.compatibility || 0) - (a?.compatibility || 0));
        break;
      case 'recent':
        filtered?.sort((a, b) => new Date(b.lastActive) - new Date(a.lastActive));
        break;
      case 'newest':
        filtered?.sort((a, b) => b?.id?.localeCompare(a?.id));
        break;
      case 'age_asc':
        filtered?.sort((a, b) => a?.age - b?.age);
        break;
      case 'age_desc':
        filtered?.sort((a, b) => b?.age - a?.age);
        break;
      default: // relevance
        filtered?.sort((a, b) => (b?.compatibility || 0) - (a?.compatibility || 0));
    }

    setFilteredProfiles(filtered);
  }, [profiles, filters, searchQuery, sortBy]);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      ageRange: '',
      location: [],
      education: [],
      religiosity: [],
      hasChildren: null,
      acceptsChildren: null,
      marriageGoals: []
    });
    setSearchQuery('');
  };

  const handleViewProfile = (profile) => {
    // Check daily limit for free users
    if (!currentUser?.isPremium && dailyLimits?.profileViews?.used >= dailyLimits?.profileViews?.limit) {
      setUpgradeModalTrigger('limit_reached');
      setIsUpgradeModalOpen(true);
      return;
    }

    // Navigate to profile details
    navigate(`/profile-details?id=${profile?.id}`);
  };

  const handleSendInterest = (profile) => {
    if (!currentUser?.isPremium) {
      setUpgradeModalTrigger('chat_request');
      setIsUpgradeModalOpen(true);
      return;
    }

    // Handle sending interest (premium feature)
    console.log('Sending interest to:', profile?.displayName);
  };

  const handleUpgrade = () => {
    setIsUpgradeModalOpen(false);
    navigate('/membership-management');
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleSearchSubmit = (query) => {
    setIsLoading(true);
    setSearchQuery(query);
    
    // Simulate search delay
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Browse Profiles</h1>
              <p className="text-muted-foreground mt-1">
                Discover compatible matches in your area
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate('/user-dashboard')}
              iconName="ArrowLeft"
              iconPosition="left"
              iconSize={16}
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar - Filters */}
          <div className="lg:w-80 flex-shrink-0">
            <FilterPanel
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onClearFilters={handleClearFilters}
              isOpen={isFilterOpen}
              onToggle={() => setIsFilterOpen(!isFilterOpen)}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Usage Limit Banner */}
            {!currentUser?.isPremium && (
              <UsageLimitBanner
                dailyLimits={dailyLimits}
                onUpgrade={() => {
                  setUpgradeModalTrigger('limit_reached');
                  setIsUpgradeModalOpen(true);
                }}
                className="mb-6"
              />
            )}

            {/* Search and Controls */}
            <div className="space-y-4 mb-6">
              <SearchBar
                searchQuery={searchQuery}
                onSearchChange={handleSearch}
                onSearchSubmit={handleSearchSubmit}
                placeholder="Search by name, location, or profession..."
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-muted-foreground">
                    {filteredProfiles?.length} profile{filteredProfiles?.length !== 1 ? 's' : ''} found
                  </span>
                  {!currentUser?.isPremium && (
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <Icon name="Eye" size={12} />
                      <span>
                        {dailyLimits?.profileViews?.limit - dailyLimits?.profileViews?.used} views remaining
                      </span>
                    </div>
                  )}
                </div>

                <SortControls
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />
              </div>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="text-center py-12">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-muted-foreground">Searching for profiles...</p>
              </div>
            )}

            {/* Profile Grid */}
            {!isLoading && (
              <ProfileGrid
                profiles={filteredProfiles}
                viewMode={viewMode}
                isPremium={currentUser?.isPremium}
                onViewProfile={handleViewProfile}
                onSendInterest={handleSendInterest}
              />
            )}

            {/* Load More Button */}
            {!isLoading && filteredProfiles?.length > 0 && (
              <div className="text-center mt-8">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    // Load more profiles logic
                    console.log('Loading more profiles...');
                  }}
                  iconName="Plus"
                  iconPosition="left"
                  iconSize={16}
                >
                  Load More Profiles
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Premium Upgrade Modal */}
      <PremiumUpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
        onUpgrade={handleUpgrade}
        trigger={upgradeModalTrigger}
      />
    </div>
  );
};

export default ProfileBrowse;