import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityTracker = ({ 
  activityData = {},
  onGenerateReport,
  onExportData,
  className = ""
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [showDetailedView, setShowDetailedView] = useState(false);

  const mockActivityData = {
    week: {
      profileViews: 15,
      profileViewsChange: +12,
      newMatches: 3,
      newMatchesChange: +1,
      messagesExchanged: 24,
      messagesExchangedChange: +8,
      timeSpent: 180, // minutes
      timeSpentChange: -15,
      lastActive: "2 hours ago"
    },
    month: {
      profileViews: 68,
      profileViewsChange: +23,
      newMatches: 12,
      newMatchesChange: +4,
      messagesExchanged: 156,
      messagesExchangedChange: +45,
      timeSpent: 720, // minutes
      timeSpentChange: +60,
      lastActive: "2 hours ago"
    }
  };

  const recentActivities = [
    {
      id: 1,
      type: 'profile_view',
      description: 'Profile viewed by Ahmad M.',
      timestamp: '2 hours ago',
      icon: 'Eye',
      severity: 'normal'
    },
    {
      id: 2,
      type: 'message_sent',
      description: 'Sent message to Omar S.',
      timestamp: '4 hours ago',
      icon: 'MessageCircle',
      severity: 'normal'
    },
    {
      id: 3,
      type: 'match',
      description: 'New match with Fatima K.',
      timestamp: '1 day ago',
      icon: 'Heart',
      severity: 'positive'
    },
    {
      id: 4,
      type: 'profile_update',
      description: 'Updated occupation information',
      timestamp: '2 days ago',
      icon: 'Edit',
      severity: 'normal'
    },
    {
      id: 5,
      type: 'chat_request',
      description: 'Received chat request from Yusuf A.',
      timestamp: '3 days ago',
      icon: 'MessageSquare',
      severity: 'attention'
    }
  ];

  const data = activityData?.[selectedPeriod] || mockActivityData?.[selectedPeriod];

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const getChangeIcon = (change) => {
    if (change > 0) return 'TrendingUp';
    if (change < 0) return 'TrendingDown';
    return 'Minus';
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'positive': return 'text-success';
      case 'attention': return 'text-warning';
      case 'concern': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getSeverityBg = (severity) => {
    switch (severity) {
      case 'positive': return 'bg-success/10';
      case 'attention': return 'bg-warning/10';
      case 'concern': return 'bg-error/10';
      default: return 'bg-muted';
    }
  };

  const handleGenerateReport = () => {
    onGenerateReport?.(selectedPeriod);
  };

  const handleExportData = () => {
    onExportData?.(selectedPeriod);
  };

  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      <div className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Activity Tracking</h2>
            <p className="text-sm text-muted-foreground">
              Monitor platform engagement and interaction patterns
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {/* Period Selector */}
            <div className="flex items-center space-x-1 bg-muted p-1 rounded-lg">
              {[
                { key: 'week', label: 'Week' },
                { key: 'month', label: 'Month' }
              ]?.map((period) => (
                <button
                  key={period?.key}
                  onClick={() => setSelectedPeriod(period?.key)}
                  className={`
                    px-3 py-1 text-sm font-medium rounded-md transition-smooth
                    ${selectedPeriod === period?.key
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                    }
                  `}
                >
                  {period?.label}
                </button>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleGenerateReport}
              iconName="FileText"
              iconPosition="left"
              iconSize={14}
            >
              Report
            </Button>
          </div>
        </div>

        {/* Activity Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Eye" size={16} className="text-primary" />
              </div>
              <div className={`flex items-center space-x-1 ${getChangeColor(data?.profileViewsChange)}`}>
                <Icon name={getChangeIcon(data?.profileViewsChange)} size={12} />
                <span className="text-xs font-medium">
                  {data?.profileViewsChange > 0 ? '+' : ''}{data?.profileViewsChange}
                </span>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{data?.profileViews}</p>
            <p className="text-sm text-muted-foreground">Profile Views</p>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                <Icon name="Heart" size={16} className="text-success" />
              </div>
              <div className={`flex items-center space-x-1 ${getChangeColor(data?.newMatchesChange)}`}>
                <Icon name={getChangeIcon(data?.newMatchesChange)} size={12} />
                <span className="text-xs font-medium">
                  {data?.newMatchesChange > 0 ? '+' : ''}{data?.newMatchesChange}
                </span>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{data?.newMatches}</p>
            <p className="text-sm text-muted-foreground">New Matches</p>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="MessageCircle" size={16} className="text-accent" />
              </div>
              <div className={`flex items-center space-x-1 ${getChangeColor(data?.messagesExchangedChange)}`}>
                <Icon name={getChangeIcon(data?.messagesExchangedChange)} size={12} />
                <span className="text-xs font-medium">
                  {data?.messagesExchangedChange > 0 ? '+' : ''}{data?.messagesExchangedChange}
                </span>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{data?.messagesExchanged}</p>
            <p className="text-sm text-muted-foreground">Messages</p>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
                <Icon name="Clock" size={16} className="text-warning" />
              </div>
              <div className={`flex items-center space-x-1 ${getChangeColor(data?.timeSpentChange)}`}>
                <Icon name={getChangeIcon(data?.timeSpentChange)} size={12} />
                <span className="text-xs font-medium">
                  {data?.timeSpentChange > 0 ? '+' : ''}{Math.abs(data?.timeSpentChange)}m
                </span>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{formatTime(data?.timeSpent)}</p>
            <p className="text-sm text-muted-foreground">Time Spent</p>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-foreground">Recent Activities</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDetailedView(!showDetailedView)}
              iconName={showDetailedView ? "ChevronUp" : "ChevronDown"}
              iconPosition="right"
              iconSize={14}
            >
              {showDetailedView ? 'Show Less' : 'Show More'}
            </Button>
          </div>

          <div className="space-y-3">
            {recentActivities?.slice(0, showDetailedView ? recentActivities?.length : 3)?.map((activity) => (
                <div key={activity?.id} className="flex items-center space-x-4 p-3 border border-border rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getSeverityBg(activity?.severity)}`}>
                    <Icon name={activity?.icon} size={14} className={getSeverityColor(activity?.severity)} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">{activity?.description}</p>
                    <p className="text-xs text-muted-foreground">{activity?.timestamp}</p>
                  </div>

                  {activity?.severity === 'attention' && (
                    <div className="flex items-center space-x-1 px-2 py-1 bg-warning/10 rounded-full">
                      <Icon name="AlertCircle" size={12} className="text-warning" />
                      <span className="text-xs font-medium text-warning">Review</span>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>

        {/* Activity Summary */}
        <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="BarChart3" size={16} className="text-primary mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-1">Activity Summary</h4>
              <p className="text-sm text-muted-foreground">
                Your ward has been {data?.profileViews > 10 ? 'actively' : 'moderately'} engaging with the platform. 
                Last activity was {data?.lastActive}. 
                {data?.newMatches > 0 && ` ${data?.newMatches} new matches this ${selectedPeriod} show positive progress.`}
                {data?.messagesExchanged > 20 && ' Communication levels are healthy and appropriate.'}
              </p>
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
            <div>
              <h4 className="font-medium text-foreground">Export & Reports</h4>
              <p className="text-sm text-muted-foreground">
                Generate detailed reports for family discussions
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportData}
                iconName="Download"
                iconPosition="left"
                iconSize={14}
              >
                Export Data
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleGenerateReport}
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
    </div>
  );
};

export default ActivityTracker;