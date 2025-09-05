import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const NotificationCenter = ({ 
  notifications = [],
  onMarkAsRead,
  onMarkAllAsRead,
  onNotificationClick,
  className = ""
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all', 'unread', 'matches', 'messages', 'system'

  const notificationTypes = {
    match: {
      icon: 'Heart',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      label: 'New Match'
    },
    message: {
      icon: 'MessageCircle',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      label: 'New Message'
    },
    profile_view: {
      icon: 'Eye',
      color: 'text-success',
      bgColor: 'bg-success/10',
      label: 'Profile View'
    },
    guardian: {
      icon: 'Shield',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      label: 'Guardian Activity'
    },
    membership: {
      icon: 'Crown',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      label: 'Membership'
    },
    system: {
      icon: 'Bell',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
      label: 'System'
    }
  };

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  const filteredNotifications = notifications?.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification?.read;
    if (filter === 'matches') return notification?.type === 'match';
    if (filter === 'messages') return notification?.type === 'message';
    if (filter === 'system') return ['system', 'membership']?.includes(notification?.type);
    return true;
  });

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - notificationTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleNotificationClick = (notification) => {
    if (!notification?.read) {
      onMarkAsRead?.(notification?.id);
    }
    onNotificationClick?.(notification);
    setIsOpen(false);
  };

  const handleMarkAllAsRead = () => {
    onMarkAllAsRead?.();
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event?.target?.closest('.notification-center')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className={`relative notification-center ${className}`}>
      {/* Notification Bell */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-muted-foreground hover:text-foreground transition-smooth rounded-md hover:bg-muted"
      >
        <Icon name="Bell" size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>
      {/* Notification Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 md:w-96 bg-popover border border-border rounded-lg shadow-islamic-lg z-200 animate-fade-in">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-foreground">Notifications</h3>
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={handleMarkAllAsRead}
                  className="text-primary hover:text-primary-foreground hover:bg-primary"
                >
                  Mark all read
                </Button>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex space-x-1">
              {[
                { key: 'all', label: 'All' },
                { key: 'unread', label: 'Unread' },
                { key: 'matches', label: 'Matches' },
                { key: 'messages', label: 'Messages' },
                { key: 'system', label: 'System' }
              ]?.map((tab) => (
                <button
                  key={tab?.key}
                  onClick={() => setFilter(tab?.key)}
                  className={`
                    px-3 py-1 text-xs font-medium rounded-md transition-smooth
                    ${filter === tab?.key
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                >
                  {tab?.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {filteredNotifications?.length === 0 ? (
              <div className="p-8 text-center">
                <Icon name="Bell" size={32} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filteredNotifications?.map((notification) => {
                  const typeInfo = notificationTypes?.[notification?.type] || notificationTypes?.system;
                  
                  return (
                    <button
                      key={notification?.id}
                      onClick={() => handleNotificationClick(notification)}
                      className={`
                        w-full p-4 text-left hover:bg-muted transition-smooth
                        ${!notification?.read ? 'bg-primary/5' : ''}
                      `}
                    >
                      <div className="flex space-x-3">
                        <div className={`p-2 rounded-md ${typeInfo?.bgColor} flex-shrink-0`}>
                          <Icon name={typeInfo?.icon} size={16} className={typeInfo?.color} />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className={`text-sm font-medium ${!notification?.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                                {notification?.title}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                {notification?.message}
                              </p>
                            </div>
                            <div className="flex items-center space-x-2 ml-2">
                              <span className="text-xs text-muted-foreground">
                                {formatTimeAgo(notification?.timestamp)}
                              </span>
                              {!notification?.read && (
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          {filteredNotifications?.length > 0 && (
            <div className="p-3 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                onClick={() => {
                  setIsOpen(false);
                  // Navigate to full notifications page
                }}
                className="text-primary hover:text-primary-foreground hover:bg-primary"
              >
                View All Notifications
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;