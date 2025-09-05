import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ChatSidebar from './components/ChatSidebar';
import ChatHeader from './components/ChatHeader';
import MessageList from './components/MessageList';
import MessageInput from './components/MessageInput';
import ChatRequestModal from './components/ChatRequestModal';
import GuardianOverlayPanel from './components/GuardianOverlayPanel';

const ChatInterface = () => {
  const navigate = useNavigate();
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [showSidebar, setShowSidebar] = useState(true);
  const [showGuardianPanel, setShowGuardianPanel] = useState(false);
  const [guardianMode, setGuardianMode] = useState(false);
  const [chatRequestModal, setChatRequestModal] = useState({ isOpen: false, request: null });
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);

  // Mock user data
  const currentUser = {
    id: "user_001",
    name: "Aisha Rahman",
    email: "aisha.rahman@email.com",
    membershipTier: "premium",
    isPremium: true,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  };

  // Mock guardian info
  const guardianInfo = {
    id: "guardian_001",
    name: "Fatima Rahman",
    relationship: "Mother",
    isActive: true
  };

  // Mock conversations data
  const [conversations, setConversations] = useState([
    {
      id: "conv_001",
      participant: {
        id: "user_002",
        name: "Ahmad Hassan",
        age: 32,
        location: "Singapore",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        isOnline: true,
        lastSeen: null,
        isVerified: true,
        membershipTier: "premium"
      },
      status: "accepted",
      lastMessage: {
        id: "msg_001",
        content: "Assalamu Alaikum. Thank you for accepting my chat request. I would love to know more about your family background.",
        senderId: "user_002",
        timestamp: new Date(Date.now() - 300000),
        read: false,
        delivered: true
      },
      unreadCount: 2,
      guardianOverSight: true,
      messages: [
        {
          id: "msg_001",
          content: "Assalamu Alaikum. I hope you are doing well. I came across your profile and felt we might be compatible.",
          senderId: "user_002",
          timestamp: new Date(Date.now() - 3600000),
          read: true,
          delivered: true
        },
        {
          id: "msg_002",
          content: "Wa alaikum assalam. Thank you for your message. I appreciate your respectful approach.",
          senderId: "user_001",
          timestamp: new Date(Date.now() - 3300000),
          read: true,
          delivered: true
        },
        {
          id: "msg_003",
          content: "I would like to know more about your family values and what you're looking for in a marriage partner.",
          senderId: "user_001",
          timestamp: new Date(Date.now() - 3000000),
          read: true,
          delivered: true
        },
        {
          id: "msg_004",
          content: "Assalamu Alaikum. Thank you for accepting my chat request. I would love to know more about your family background.",
          senderId: "user_002",
          timestamp: new Date(Date.now() - 300000),
          read: false,
          delivered: true
        }
      ]
    },
    {
      id: "conv_002",
      participant: {
        id: "user_003",
        name: "Zainab Ali",
        age: 28,
        location: "Singapore",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        isOnline: false,
        lastSeen: new Date(Date.now() - 7200000),
        isVerified: false,
        membershipTier: "basic"
      },
      status: "pending",
      lastMessage: {
        id: "msg_005",
        content: "Assalamu Alaikum sister. I would like to get to know you better for the purpose of marriage.",
        senderId: "user_003",
        timestamp: new Date(Date.now() - 86400000),
        read: false,
        delivered: true
      },
      unreadCount: 1,
      guardianOverSight: false,
      messages: [
        {
          id: "msg_005",
          content: "Assalamu Alaikum sister. I would like to get to know you better for the purpose of marriage.",
          senderId: "user_003",
          timestamp: new Date(Date.now() - 86400000),
          read: false,
          delivered: true
        }
      ]
    },
    {
      id: "conv_003",
      participant: {
        id: "user_004",
        name: "Omar Ibrahim",
        age: 35,
        location: "Singapore",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        isOnline: false,
        lastSeen: new Date(Date.now() - 172800000),
        isVerified: true,
        membershipTier: "premium"
      },
      status: "accepted",
      lastMessage: {
        id: "msg_006",
        content: "Thank you for the conversation. I will discuss with my family and get back to you soon, insha'Allah.",
        senderId: "user_001",
        timestamp: new Date(Date.now() - 172800000),
        read: true,
        delivered: true
      },
      unreadCount: 0,
      guardianOverSight: true,
      messages: [
        {
          id: "msg_006",
          content: "Thank you for the conversation. I will discuss with my family and get back to you soon, insha'Allah.",
          senderId: "user_001",
          timestamp: new Date(Date.now() - 172800000),
          read: true,
          delivered: true
        }
      ]
    }
  ]);

  // Mock pending chat requests
  const [pendingRequests, setPendingRequests] = useState([
    {
      requestId: "req_001",
      sender: {
        id: "user_005",
        name: "Yusuf Ahmed",
        age: 30,
        location: "Singapore",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
        isVerified: true
      },
      message: "Assalamu Alaikum sister. I came across your profile and believe we share similar values and goals. I would be honored to get to know you better for the purpose of marriage, with the involvement of our families.",
      timestamp: new Date(Date.now() - 1800000)
    }
  ]);

  // Rate limiting info
  const rateLimitInfo = {
    remaining: 8,
    resetTime: new Date(Date.now() + 3600000 * 12) // 12 hours from now
  };

  const activeConversation = conversations?.find(conv => conv?.id === activeConversationId);

  // Check for premium membership
  useEffect(() => {
    if (!currentUser?.isPremium) {
      setShowUpgradePrompt(true);
    }
  }, [currentUser?.isPremium]);

  // Auto-select first conversation on desktop
  useEffect(() => {
    if (conversations?.length > 0 && !activeConversationId && window.innerWidth >= 768) {
      setActiveConversationId(conversations?.[0]?.id);
    }
  }, [conversations, activeConversationId]);

  // Check for pending requests
  useEffect(() => {
    if (pendingRequests?.length > 0 && !chatRequestModal?.isOpen) {
      setChatRequestModal({
        isOpen: true,
        request: pendingRequests?.[0]
      });
    }
  }, [pendingRequests, chatRequestModal?.isOpen]);

  const handleConversationSelect = (conversation) => {
    setActiveConversationId(conversation?.id);
    if (window.innerWidth < 768) {
      setShowSidebar(false);
    }
  };

  const handleBackToSidebar = () => {
    setShowSidebar(true);
    setActiveConversationId(null);
  };

  const handleSendMessage = (content) => {
    if (!activeConversationId || !content?.trim()) return;

    const newMessage = {
      id: `msg_${Date.now()}`,
      content: content?.trim(),
      senderId: currentUser?.id,
      timestamp: new Date(),
      read: false,
      delivered: false
    };

    setConversations(prev => prev?.map(conv => {
      if (conv?.id === activeConversationId) {
        return {
          ...conv,
          messages: [...conv?.messages, newMessage],
          lastMessage: newMessage
        };
      }
      return conv;
    }));

    // Simulate message delivery
    setTimeout(() => {
      setConversations(prev => prev?.map(conv => {
        if (conv?.id === activeConversationId) {
          return {
            ...conv,
            messages: conv?.messages?.map(msg => 
              msg?.id === newMessage?.id ? { ...msg, delivered: true } : msg
            )
          };
        }
        return conv;
      }));
    }, 1000);
  };

  const handleAcceptChatRequest = async (requestId, response) => {
    const request = pendingRequests?.find(req => req?.requestId === requestId);
    if (!request) return;

    // Create new conversation
    const newConversation = {
      id: `conv_${Date.now()}`,
      participant: request?.sender,
      status: "accepted",
      lastMessage: {
        id: `msg_${Date.now()}`,
        content: response,
        senderId: currentUser?.id,
        timestamp: new Date(),
        read: false,
        delivered: true
      },
      unreadCount: 0,
      guardianOverSight: true,
      messages: [
        {
          id: `msg_initial_${Date.now()}`,
          content: request?.message,
          senderId: request?.sender?.id,
          timestamp: request?.timestamp,
          read: true,
          delivered: true
        },
        {
          id: `msg_response_${Date.now()}`,
          content: response,
          senderId: currentUser?.id,
          timestamp: new Date(),
          read: false,
          delivered: true
        }
      ]
    };

    setConversations(prev => [newConversation, ...prev]);
    setPendingRequests(prev => prev?.filter(req => req?.requestId !== requestId));
    setActiveConversationId(newConversation?.id);
  };

  const handleDeclineChatRequest = async (requestId, response) => {
    setPendingRequests(prev => prev?.filter(req => req?.requestId !== requestId));
  };

  const handleNewChat = () => {
    navigate('/profile-browse');
  };

  const handleProfileView = () => {
    if (activeConversation) {
      navigate('/profile-details', { 
        state: { userId: activeConversation?.participant?.id } 
      });
    }
  };

  const handleReport = () => {
    // Implement report functionality
    console.log('Report user');
  };

  const handleBlock = () => {
    // Implement block functionality
    console.log('Block user');
  };

  const handleGuardianToggle = () => {
    setGuardianMode(!guardianMode);
    if (!showGuardianPanel) {
      setShowGuardianPanel(true);
    }
  };

  // Premium upgrade prompt
  if (showUpgradePrompt && !currentUser?.isPremium) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-card border border-border rounded-lg shadow-islamic-lg p-6 text-center">
          <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Crown" size={32} className="text-accent" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Premium Feature</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Chat functionality is available for Premium members only. 
            Upgrade your membership to start meaningful conversations.
          </p>
          <div className="space-y-3">
            <Button
              variant="default"
              onClick={() => navigate('/membership-management')}
              iconName="Crown"
              iconPosition="left"
              fullWidth
            >
              Upgrade to Premium
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/user-dashboard')}
              fullWidth
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="h-screen flex">
        {/* Chat Sidebar */}
        <div className={`
          ${showSidebar ? 'flex' : 'hidden'} md:flex
          w-full md:w-80 lg:w-96 flex-shrink-0
        `}>
          <ChatSidebar
            conversations={conversations}
            activeConversationId={activeConversationId}
            onConversationSelect={handleConversationSelect}
            onNewChat={handleNewChat}
            user={currentUser}
            className="w-full"
          />
        </div>

        {/* Main Chat Area */}
        <div className={`
          ${!showSidebar || activeConversationId ? 'flex' : 'hidden'} md:flex
          flex-1 flex-col
        `}>
          {activeConversation ? (
            <>
              <ChatHeader
                conversation={activeConversation}
                onBack={handleBackToSidebar}
                onProfileView={handleProfileView}
                onReport={handleReport}
                onBlock={handleBlock}
                onGuardianToggle={handleGuardianToggle}
                guardianMode={guardianMode}
              />
              
              <MessageList
                messages={activeConversation?.messages}
                currentUserId={currentUser?.id}
                participant={activeConversation?.participant}
                guardianMode={guardianMode}
                onMessageAction={(messageId, action) => console.log('Message action:', messageId, action)}
                className="flex-1"
              />
              
              <MessageInput
                onSendMessage={handleSendMessage}
                disabled={activeConversation?.status === 'pending'}
                rateLimitInfo={rateLimitInfo}
                guardianMode={guardianMode}
              />
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="text-center">
                <Icon name="MessageCircle" size={64} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Select a conversation
                </h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  Choose a conversation from the sidebar to start chatting, 
                  or browse profiles to find new connections.
                </p>
                <Button
                  variant="outline"
                  onClick={handleNewChat}
                  iconName="Plus"
                  iconPosition="left"
                  className="mt-4"
                >
                  Browse Profiles
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Guardian Overlay Panel */}
        {showGuardianPanel && (
          <div className="w-80 flex-shrink-0 hidden lg:block">
            <GuardianOverlayPanel
              conversation={activeConversation}
              guardianInfo={guardianInfo}
              onFlagMessage={(messageId) => console.log('Flag message:', messageId)}
              onAddNote={(note) => console.log('Add note:', note)}
              onToggleSupervision={(settings) => console.log('Update supervision:', settings)}
              onClose={() => setShowGuardianPanel(false)}
              isVisible={showGuardianPanel}
              className="h-full"
            />
          </div>
        )}
      </div>
      {/* Chat Request Modal */}
      <ChatRequestModal
        request={chatRequestModal?.request}
        onAccept={handleAcceptChatRequest}
        onDecline={handleDeclineChatRequest}
        onClose={() => setChatRequestModal({ isOpen: false, request: null })}
        isOpen={chatRequestModal?.isOpen}
      />
    </div>
  );
};

export default ChatInterface;