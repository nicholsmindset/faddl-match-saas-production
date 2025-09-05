import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MessageInput = ({ 
  onSendMessage,
  disabled = false,
  rateLimitInfo = {},
  guardianMode = false,
  className = ""
}) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef(null);

  const { remaining = 10, resetTime } = rateLimitInfo;

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (!message?.trim() || disabled || remaining <= 0) return;
    
    onSendMessage(message?.trim());
    setMessage('');
    
    // Reset textarea height
    if (textareaRef?.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleTextareaChange = (e) => {
    setMessage(e?.target?.value);
    
    // Auto-resize textarea
    const textarea = e?.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea?.scrollHeight, 120) + 'px';
  };

  const formatResetTime = () => {
    if (!resetTime) return '';
    
    const now = new Date();
    const reset = new Date(resetTime);
    const diffInMinutes = Math.ceil((reset - now) / (1000 * 60));
    
    if (diffInMinutes <= 0) return 'Reset now';
    if (diffInMinutes < 60) return `Reset in ${diffInMinutes}m`;
    return `Reset in ${Math.ceil(diffInMinutes / 60)}h`;
  };

  const isRateLimited = remaining <= 0;
  const canSend = message?.trim() && !disabled && !isRateLimited;

  return (
    <div className={`bg-card border-t border-border ${className}`}>
      {/* Islamic Etiquette Guidelines */}
      <div className="px-4 py-2 bg-primary/5 border-b border-primary/10">
        <div className="flex items-start space-x-2">
          <Icon name="Heart" size={14} className="text-primary mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted-foreground">
            Please maintain Islamic etiquette: Be respectful, honest, and purposeful in your communication. 
            Avoid inappropriate topics and remember that family oversight may be active.
          </p>
        </div>
      </div>
      {/* Rate Limit Warning */}
      {isRateLimited && (
        <div className="px-4 py-2 bg-warning/5 border-b border-warning/10">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={14} className="text-warning" />
            <p className="text-xs text-warning">
              Daily message limit reached. {formatResetTime()}.
            </p>
          </div>
        </div>
      )}
      {/* Guardian Mode Indicator */}
      {guardianMode && (
        <div className="px-4 py-2 bg-warning/5 border-b border-warning/10">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={14} className="text-warning" />
            <p className="text-xs text-warning">
              Guardian oversight mode active. All messages are monitored.
            </p>
          </div>
        </div>
      )}
      {/* Message Input */}
      <form onSubmit={handleSubmit} className="p-4">
        <div className="flex items-end space-x-3">
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={handleTextareaChange}
              onKeyPress={handleKeyPress}
              placeholder={isRateLimited ? "Daily message limit reached" : "Type your message..."}
              disabled={disabled || isRateLimited}
              rows={1}
              className="w-full resize-none bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ minHeight: '44px', maxHeight: '120px' }}
            />
            
            {/* Character Count & Rate Limit Info */}
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center space-x-4">
                <span className={`text-xs ${message?.length > 500 ? 'text-error' : 'text-muted-foreground'}`}>
                  {message?.length}/500
                </span>
                
                {!isRateLimited && (
                  <span className="text-xs text-muted-foreground">
                    {remaining} messages remaining today
                  </span>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center space-x-1">
                    <div className="flex space-x-1">
                      <div className="w-1 h-1 bg-primary rounded-full animate-bounce"></div>
                      <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-xs text-muted-foreground">Typing...</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Send Button */}
          <Button
            type="submit"
            variant={canSend ? "default" : "ghost"}
            size="icon"
            disabled={!canSend}
            iconName="Send"
            className={`flex-shrink-0 ${canSend ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'text-muted-foreground'}`}
          />
        </div>
      </form>
      {/* Quick Responses (for initial messages) */}
      <div className="px-4 pb-4">
        <div className="flex flex-wrap gap-2">
          {[
            "Assalamu Alaikum",
            "Thank you for your interest",
            "I'd like to know more about you",
            "May we speak with family involvement?"
          ]?.map((quickResponse, index) => (
            <button
              key={index}
              onClick={() => setMessage(quickResponse)}
              disabled={disabled || isRateLimited}
              className="px-3 py-1.5 text-xs bg-muted text-muted-foreground rounded-full hover:bg-muted/80 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {quickResponse}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MessageInput;