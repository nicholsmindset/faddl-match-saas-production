import React, { useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MessageList = ({ 
  messages = [], 
  currentUserId,
  participant,
  onMessageAction,
  guardianMode = false,
  className = ""
}) => {
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatMessageTime = (timestamp) => {
    const messageTime = new Date(timestamp);
    return messageTime?.toLocaleTimeString('en-SG', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDateSeparator = (timestamp) => {
    const messageDate = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday?.setDate(yesterday?.getDate() - 1);

    if (messageDate?.toDateString() === today?.toDateString()) {
      return 'Today';
    } else if (messageDate?.toDateString() === yesterday?.toDateString()) {
      return 'Yesterday';
    } else {
      return messageDate?.toLocaleDateString('en-SG', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    }
  };

  const shouldShowDateSeparator = (currentMessage, previousMessage) => {
    if (!previousMessage) return true;
    
    const currentDate = new Date(currentMessage.timestamp)?.toDateString();
    const previousDate = new Date(previousMessage.timestamp)?.toDateString();
    
    return currentDate !== previousDate;
  };

  const getMessageStatus = (message) => {
    if (message?.senderId !== currentUserId) return null;
    
    if (message?.read) return { icon: 'CheckCheck', color: 'text-primary', label: 'Read' };
    if (message?.delivered) return { icon: 'Check', color: 'text-muted-foreground', label: 'Delivered' };
    return { icon: 'Clock', color: 'text-muted-foreground', label: 'Sending' };
  };

  const renderMessage = (message, index) => {
    const isCurrentUser = message?.senderId === currentUserId;
    const previousMessage = index > 0 ? messages?.[index - 1] : null;
    const showDateSeparator = shouldShowDateSeparator(message, previousMessage);
    const messageStatus = getMessageStatus(message);

    return (
      <div key={message?.id}>
        {/* Date Separator */}
        {showDateSeparator && (
          <div className="flex items-center justify-center my-4">
            <div className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full">
              {formatDateSeparator(message?.timestamp)}
            </div>
          </div>
        )}
        {/* Message */}
        <div className={`flex mb-4 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
          <div className={`flex max-w-xs lg:max-w-md ${isCurrentUser ? 'flex-row-reverse' : 'flex-row'} space-x-2`}>
            {/* Avatar */}
            {!isCurrentUser && (
              <div className="w-8 h-8 rounded-full overflow-hidden bg-muted flex-shrink-0">
                <Image
                  src={participant?.avatar}
                  alt={participant?.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Message Content */}
            <div className={`${isCurrentUser ? 'mr-2' : 'ml-2'}`}>
              <div
                className={`
                  px-4 py-2 rounded-lg break-words
                  ${isCurrentUser 
                    ? 'bg-primary text-primary-foreground rounded-br-sm' 
                    : 'bg-muted text-foreground rounded-bl-sm'
                  }
                `}
              >
                <p className="text-sm leading-relaxed">{message?.content}</p>
              </div>

              {/* Message Info */}
              <div className={`flex items-center mt-1 space-x-2 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                <span className="text-xs text-muted-foreground">
                  {formatMessageTime(message?.timestamp)}
                </span>
                
                {messageStatus && (
                  <Icon 
                    name={messageStatus?.icon} 
                    size={12} 
                    className={messageStatus?.color}
                    title={messageStatus?.label}
                  />
                )}

                {guardianMode && message?.flaggedByGuardian && (
                  <Icon 
                    name="Flag" 
                    size={12} 
                    className="text-warning"
                    title="Flagged by guardian"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (messages?.length === 0) {
    return (
      <div className={`flex-1 flex items-center justify-center p-8 ${className}`}>
        <div className="text-center">
          <Icon name="MessageCircle" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">Start a conversation</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Send a respectful message to begin your matrimonial conversation. 
            Remember to maintain Islamic etiquette in all communications.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={messagesContainerRef}
      className={`flex-1 overflow-y-auto p-4 bg-background ${className}`}
    >
      <div className="space-y-1">
        {messages?.map((message, index) => renderMessage(message, index))}
      </div>
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;