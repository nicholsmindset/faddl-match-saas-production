import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ChatOversightPanel = ({ 
  conversations = [],
  onViewConversation,
  onSetChatPermissions,
  className = ""
}) => {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);

  const mockConversations = [
    {
      id: 1,
      participantName: "Omar Siddique",
      participantAge: 32,
      participantLocation: "Singapore",
      participantPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      lastMessage: "Thank you for sharing about your family values. I really appreciate your perspective on raising children with Islamic principles.",
      lastMessageTime: "2 hours ago",
      messageCount: 12,
      status: "active",
      appropriatenessScore: 95,
      flaggedMessages: 0,
      conversationStarted: "3 days ago"
    },
    {
      id: 2,
      participantName: "Ahmad Hassan",
      participantAge: 29,
      participantLocation: "Singapore",
      participantPhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      lastMessage: "I would love to know more about your interests and hobbies. What do you enjoy doing in your free time?",
      lastMessageTime: "1 day ago",
      messageCount: 8,
      status: "pending_review",
      appropriatenessScore: 88,
      flaggedMessages: 1,
      conversationStarted: "5 days ago"
    },
    {
      id: 3,
      participantName: "Yusuf Ali",
      participantAge: 35,
      participantLocation: "Singapore",
      participantPhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
      lastMessage: "Assalamu alaikum, I hope you're having a blessed day. I noticed we share similar values regarding family and faith.",
      lastMessageTime: "2 days ago",
      messageCount: 5,
      status: "new",
      appropriatenessScore: 98,
      flaggedMessages: 0,
      conversationStarted: "2 days ago"
    }
  ];

  const chats = conversations?.length > 0 ? conversations : mockConversations;

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'pending_review': return 'text-warning';
      case 'new': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'active': return 'bg-success/10';
      case 'pending_review': return 'bg-warning/10';
      case 'new': return 'bg-primary/10';
      default: return 'bg-muted';
    }
  };

  const getAppropriatenessColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const handleViewConversation = (conversation) => {
    setSelectedConversation(conversation);
    onViewConversation?.(conversation);
  };

  const handleSetPermissions = () => {
    setShowPermissionsModal(true);
    onSetChatPermissions?.();
  };

  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <h2 className="text-lg font-semibold text-foreground">Chat Oversight</h2>
            <div className="flex items-center space-x-1 px-2 py-1 bg-primary/10 rounded-full">
              <Icon name="MessageCircle" size={14} className="text-primary" />
              <span className="text-xs font-medium text-primary">{chats?.length} Active</span>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSetPermissions}
            iconName="Settings"
            iconPosition="left"
            iconSize={14}
          >
            Permissions
          </Button>
        </div>

        {/* Chat Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-sm font-medium text-foreground">Appropriate Chats</span>
            </div>
            <p className="text-2xl font-bold text-success">
              {chats?.filter(c => c?.appropriatenessScore >= 90)?.length}
            </p>
          </div>

          <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="AlertTriangle" size={16} className="text-warning" />
              <span className="text-sm font-medium text-foreground">Need Review</span>
            </div>
            <p className="text-2xl font-bold text-warning">
              {chats?.filter(c => c?.status === 'pending_review')?.length}
            </p>
          </div>

          <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">New Chats</span>
            </div>
            <p className="text-2xl font-bold text-primary">
              {chats?.filter(c => c?.status === 'new')?.length}
            </p>
          </div>
        </div>

        {/* Conversations List */}
        <div className="space-y-4">
          <h3 className="font-medium text-foreground">Recent Conversations</h3>
          
          {chats?.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="MessageCircle" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No Active Conversations</h3>
              <p className="text-sm text-muted-foreground">
                Your ward hasn't started any conversations yet.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {chats?.map((conversation) => (
                <div 
                  key={conversation?.id} 
                  className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-smooth cursor-pointer"
                  onClick={() => handleViewConversation(conversation)}
                >
                  <div className="flex items-start space-x-4">
                    {/* Participant Photo */}
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={conversation?.participantPhoto}
                        alt={conversation?.participantName}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Conversation Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-foreground">
                            {conversation?.participantName}
                          </h4>
                          <p className="text-xs text-muted-foreground">
                            {conversation?.participantAge} years • {conversation?.participantLocation}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBg(conversation?.status)} ${getStatusColor(conversation?.status)}`}>
                            {conversation?.status?.replace('_', ' ')}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {conversation?.lastMessageTime}
                          </span>
                        </div>
                      </div>

                      {/* Last Message */}
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {conversation?.lastMessage}
                      </p>

                      {/* Conversation Stats */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Icon name="MessageSquare" size={14} className="text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              {conversation?.messageCount} messages
                            </span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Icon name="Calendar" size={14} className="text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              Started {conversation?.conversationStarted}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3">
                          {/* Appropriateness Score */}
                          <div className="flex items-center space-x-1">
                            <Icon name="Shield" size={14} className={getAppropriatenessColor(conversation?.appropriatenessScore)} />
                            <span className={`text-xs font-medium ${getAppropriatenessColor(conversation?.appropriatenessScore)}`}>
                              {conversation?.appropriatenessScore}%
                            </span>
                          </div>

                          {/* Flagged Messages */}
                          {conversation?.flaggedMessages > 0 && (
                            <div className="flex items-center space-x-1">
                              <Icon name="Flag" size={14} className="text-error" />
                              <span className="text-xs text-error">
                                {conversation?.flaggedMessages} flagged
                              </span>
                            </div>
                          )}

                          <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Guardian Guidelines */}
        <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-primary mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-1">Guardian Oversight Guidelines</h4>
              <p className="text-sm text-muted-foreground">
                As a guardian, you can monitor conversation appropriateness while respecting privacy. 
                Messages are analyzed for Islamic values alignment and respectful communication. 
                You'll be notified of any concerns requiring your attention.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatOversightPanel;