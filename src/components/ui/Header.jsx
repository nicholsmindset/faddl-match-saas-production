import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ user, guardianStatus, notificationCount = 0, onNavigate }) => {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/user-dashboard',
      icon: 'LayoutDashboard',
      membershipRequired: false,
      guardianOnly: false,
      tooltip: 'Your matrimonial journey overview'
    },
    {
      label: 'Browse',
      path: '/profile-browse',
      icon: 'Users',
      membershipRequired: false,
      guardianOnly: false,
      tooltip: 'Discover compatible profiles'
    },
    {
      label: 'Messages',
      path: '/chat-interface',
      icon: 'MessageCircle',
      membershipRequired: true,
      guardianOnly: false,
      tooltip: 'Communicate with matches'
    },
    {
      label: 'Account',
      path: '/membership-management',
      icon: 'Settings',
      membershipRequired: false,
      guardianOnly: false,
      tooltip: 'Manage your account settings'
    }
  ];

  const guardianItem = {
    label: 'Guardian',
    path: '/guardian-portal',
    icon: 'Shield',
    membershipRequired: false,
    guardianOnly: true,
    tooltip: 'Family oversight dashboard'
  };

  const isActivePath = (path) => {
    return router?.pathname === path;
  };

  const handleNavigation = (item) => {
    if (item?.membershipRequired && !user?.isPremium) {
      // Handle premium upgrade prompt
      onNavigate?.('upgrade-required', item);
      return;
    }
    
    router?.push(item?.path);
    onNavigate?.(item?.path, item);
    setIsMobileMenuOpen(false);
  };

  const toggleNotifications = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isNotificationOpen && !event?.target?.closest('.notification-dropdown')) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isNotificationOpen]);

  return (
    <header className="sticky top-0 z-100 bg-card border-b border-border shadow-islamic">
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo Section */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Heart" size={20} color="white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-semibold text-foreground">FADDL MATCH</h1>
                <p className="text-xs text-muted-foreground">Islamic Matrimony</p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item)}
                className={`
                  relative px-4 py-2 rounded-md text-sm font-medium transition-smooth
                  ${isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                  ${item?.membershipRequired && !user?.isPremium ? 'opacity-75' : ''}
                `}
                title={item?.tooltip}
              >
                <div className="flex items-center space-x-2">
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.label}</span>
                  {item?.membershipRequired && !user?.isPremium && (
                    <Icon name="Crown" size={12} className="text-accent" />
                  )}
                </div>
              </button>
            ))}
            
            {guardianStatus?.isGuardian && (
              <button
                onClick={() => handleNavigation(guardianItem)}
                className={`
                  relative px-4 py-2 rounded-md text-sm font-medium transition-smooth
                  ${isActivePath(guardianItem?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
                title={guardianItem?.tooltip}
              >
                <div className="flex items-center space-x-2">
                  <Icon name={guardianItem?.icon} size={16} />
                  <span>{guardianItem?.label}</span>
                </div>
              </button>
            )}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            {/* Notifications */}
            <div className="relative notification-dropdown">
              <button
                onClick={toggleNotifications}
                className="relative p-2 text-muted-foreground hover:text-foreground transition-smooth rounded-md hover:bg-muted"
              >
                <Icon name="Bell" size={20} />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {notificationCount > 9 ? '9+' : notificationCount}
                  </span>
                )}
              </button>

              {isNotificationOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-islamic-lg z-200 animate-fade-in">
                  <div className="p-4">
                    <h3 className="font-medium text-foreground mb-3">Notifications</h3>
                    <div className="space-y-3">
                      <div className="text-sm text-muted-foreground text-center py-8">
                        No new notifications
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <Icon name="User" size={16} className="text-muted-foreground" />
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-foreground">{user?.name || 'User'}</p>
                <p className="text-xs text-muted-foreground">
                  {user?.isPremium ? 'Premium' : 'Basic'} Member
                </p>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-smooth rounded-md hover:bg-muted"
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-card animate-slide-in">
            <nav className="px-4 py-4 space-y-2">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item)}
                  className={`
                    w-full flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium transition-smooth
                    ${isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                    ${item?.membershipRequired && !user?.isPremium ? 'opacity-75' : ''}
                  `}
                >
                  <Icon name={item?.icon} size={18} />
                  <span className="flex-1 text-left">{item?.label}</span>
                  {item?.membershipRequired && !user?.isPremium && (
                    <Icon name="Crown" size={14} className="text-accent" />
                  )}
                </button>
              ))}
              
              {guardianStatus?.isGuardian && (
                <button
                  onClick={() => handleNavigation(guardianItem)}
                  className={`
                    w-full flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium transition-smooth
                    ${isActivePath(guardianItem?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                >
                  <Icon name={guardianItem?.icon} size={18} />
                  <span className="flex-1 text-left">{guardianItem?.label}</span>
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;