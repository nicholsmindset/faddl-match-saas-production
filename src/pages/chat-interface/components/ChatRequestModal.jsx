import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ChatRequestModal = ({ 
  request,
  onAccept,
  onDecline,
  onClose,
  isOpen = false
}) => {
  const [selectedResponse, setSelectedResponse] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen || !request) return null;

  const { sender, message, timestamp, requestId } = request;

  const politeResponses = [
    "Thank you for your interest. I would like to get to know you better.",
    "Assalamu Alaikum. I appreciate your message and would like to continue our conversation.",
    "I\'m interested in learning more about you and your family background.",
    "Thank you for reaching out. I believe we could have meaningful conversations."
  ];

  const declineResponses = [
    "Thank you for your interest, but I don't feel we would be compatible.",
    "I appreciate your message, but I'm looking for different qualities in a partner.",
    "Thank you for reaching out. I wish you the best in your search.",
    "I don't think we would be a good match, but I wish you well."
  ];

  const handleAccept = async () => {
    setIsProcessing(true);
    try {
      await onAccept(requestId, selectedResponse || customMessage);
      onClose();
    } catch (error) {
      console.error('Error accepting chat request:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDecline = async () => {
    setIsProcessing(true);
    try {
      await onDecline(requestId, selectedResponse || customMessage);
      onClose();
    } catch (error) {
      console.error('Error declining chat request:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const formatRequestTime = (timestamp) => {
    const requestTime = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - requestTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return requestTime?.toLocaleDateString('en-SG', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg shadow-islamic-lg max-w-md w-full max-h-[90vh] overflow-y-auto animate-fade-in">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Chat Request</h2>
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            />
          </div>

          {/* Sender Info */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
              <Image
                src={sender?.avatar}
                alt={sender?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-medium text-foreground">{sender?.name}</h3>
                {sender?.isVerified && (
                  <Icon name="BadgeCheck" size={16} className="text-primary" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {sender?.age} years • {sender?.location}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatRequestTime(timestamp)}
              </p>
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="p-6 border-b border-border">
          <h4 className="text-sm font-medium text-foreground mb-2">Their message:</h4>
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-foreground leading-relaxed">{message}</p>
          </div>
        </div>

        {/* Response Options */}
        <div className="p-6">
          <h4 className="text-sm font-medium text-foreground mb-4">Choose your response:</h4>
          
          {/* Accept Responses */}
          <div className="mb-6">
            <h5 className="text-xs font-medium text-success mb-3">If you'd like to accept:</h5>
            <div className="space-y-2">
              {politeResponses?.map((response, index) => (
                <button
                  key={`accept-${index}`}
                  onClick={() => setSelectedResponse(response)}
                  className={`
                    w-full p-3 text-left text-sm rounded-lg border transition-smooth
                    ${selectedResponse === response
                      ? 'border-success bg-success/10 text-success' :'border-border bg-background text-foreground hover:bg-muted'
                    }
                  `}
                >
                  {response}
                </button>
              ))}
            </div>
          </div>

          {/* Decline Responses */}
          <div className="mb-6">
            <h5 className="text-xs font-medium text-error mb-3">If you'd like to decline:</h5>
            <div className="space-y-2">
              {declineResponses?.map((response, index) => (
                <button
                  key={`decline-${index}`}
                  onClick={() => setSelectedResponse(response)}
                  className={`
                    w-full p-3 text-left text-sm rounded-lg border transition-smooth
                    ${selectedResponse === response
                      ? 'border-error bg-error/10 text-error' :'border-border bg-background text-foreground hover:bg-muted'
                    }
                  `}
                >
                  {response}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Message */}
          <div className="mb-6">
            <h5 className="text-xs font-medium text-foreground mb-3">Or write your own message:</h5>
            <textarea
              value={customMessage}
              onChange={(e) => {
                setCustomMessage(e?.target?.value);
                setSelectedResponse('');
              }}
              placeholder="Write a respectful response..."
              rows={3}
              className="w-full p-3 bg-background border border-border rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {customMessage?.length}/300 characters
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={handleDecline}
              disabled={isProcessing || (!selectedResponse && !customMessage?.trim())}
              loading={isProcessing}
              className="flex-1 text-error border-error hover:bg-error hover:text-error-foreground"
            >
              Decline Respectfully
            </Button>
            <Button
              variant="default"
              onClick={handleAccept}
              disabled={isProcessing || (!selectedResponse && !customMessage?.trim())}
              loading={isProcessing}
              className="flex-1 bg-success text-success-foreground hover:bg-success/90"
            >
              Accept & Reply
            </Button>
          </div>

          {/* Guidelines */}
          <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="Info" size={14} className="text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-primary font-medium mb-1">Islamic Etiquette Reminder</p>
                <p className="text-xs text-muted-foreground">
                  Please respond with kindness and respect, regardless of your decision. 
                  Remember that both acceptance and polite decline are part of the matrimonial process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatRequestModal;