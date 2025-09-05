import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ChatSidebar = ({ 
  conversations = [], 
  activeConversationId, 
  onConversationSelect,
  onNewChat,
  user,
  className = ""
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'unread', 'pending'

  const filteredConversations = conversations?.filter(conversation => {
    const matchesSearch = conversation?.participant?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    
    if (filter === 'unread') return matchesSearch && conversation?.unreadCount > 0;
    if (filter === 'pending') return matchesSearch && conversation?.status === 'pending';
    return matchesSearch;
  });

  const formatLastMessageTime = (timestamp) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - messageTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'now';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`;
    if (diffInMinutes < 10080) return `${Math.floor(diffInMinutes / 1440)}d`;
    return messageTime?.toLocaleDateString('en-SG', { day: '2-digit', month: '2-digit' });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return 'Clock';
      case 'accepted': return 'MessageCircle';
      case 'declined': return 'XCircle';
      default: return 'MessageCircle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-warning';
      case 'accepted': return 'text-success';
      case 'declined': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className={`bg-card border-r border-border h-full flex flex-col ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Messages</h2>
          <Button
            variant="ghost"
            size="sm"
            iconName="Plus"
            onClick={onNewChat}
            className="text-primary hover:text-primary-foreground hover:bg-primary"
          >
            New
          </Button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Icon 
            name="Search" 
            size={16} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-1">
          {[
            { key: 'all', label: 'All', count: conversations?.length },
            { key: 'unread', label: 'Unread', count: conversations?.filter(c => c?.unreadCount > 0)?.length },
            { key: 'pending', label: 'Pending', count: conversations?.filter(c => c?.status === 'pending')?.length }
          ]?.map((tab) => (
            <button
              key={tab?.key}
              onClick={() => setFilter(tab?.key)}
              className={`
                flex items-center space-x-1 px-3 py-1.5 text-xs font-medium rounded-md transition-smooth
                ${filter === tab?.key
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
            >
              <span>{tab?.label}</span>
              {tab?.count > 0 && (
                <span className={`
                  px-1.5 py-0.5 rounded-full text-xs
                  ${filter === tab?.key 
                    ? 'bg-primary-foreground text-primary' 
                    : 'bg-muted text-muted-foreground'
                  }
                `}>
                  {tab?.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {filteredConversations?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="MessageCircle" size={32} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground mb-2">
              {searchQuery ? 'No conversations found' : 'No messages yet'}
            </p>
            {!searchQuery && (
              <Button
                variant="outline"
                size="sm"
                onClick={onNewChat}
                iconName="Plus"
                iconPosition="left"
              >
                Start a conversation
              </Button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredConversations?.map((conversation) => (
              <button
                key={conversation?.id}
                onClick={() => onConversationSelect(conversation)}
                className={`
                  w-full p-4 text-left hover:bg-muted transition-smooth
                  ${activeConversationId === conversation?.id ? 'bg-primary/5 border-r-2 border-primary' : ''}
                `}
              >
                <div className="flex space-x-3">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                      <Image
                        src={conversation?.participant?.avatar}
                        alt={conversation?.participant?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {conversation?.participant?.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success border-2 border-card rounded-full"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <h3 className={`text-sm font-medium truncate ${
                          conversation?.unreadCount > 0 ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {conversation?.participant?.name}
                        </h3>
                        <Icon 
                          name={getStatusIcon(conversation?.status)} 
                          size={12} 
                          className={getStatusColor(conversation?.status)} 
                        />
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-xs text-muted-foreground">
                          {formatLastMessageTime(conversation?.lastMessage?.timestamp)}
                        </span>
                        {conversation?.unreadCount > 0 && (
                          <span className="bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                            {conversation?.unreadCount > 9 ? '9+' : conversation?.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {conversation?.lastMessage?.senderId === user?.id && (
                        <Icon 
                          name={conversation?.lastMessage?.read ? "CheckCheck" : "Check"} 
                          size={12} 
                          className={conversation?.lastMessage?.read ? "text-primary" : "text-muted-foreground"} 
                        />
                      )}
                      <p className="text-xs text-muted-foreground truncate">
                        {conversation?.lastMessage?.content}
                      </p>
                    </div>

                    {conversation?.guardianOverSight && (
                      <div className="flex items-center space-x-1 mt-1">
                        <Icon name="Shield" size={10} className="text-warning" />
                        <span className="text-xs text-warning">Guardian oversight</span>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatSidebar;