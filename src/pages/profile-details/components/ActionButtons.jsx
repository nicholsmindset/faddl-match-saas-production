import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ActionButtons = ({ 
  profile, 
  currentUser, 
  onSendChatRequest, 
  onReportProfile, 
  onAddToFavorites,
  onShareProfile 
}) => {
  const [isRequestSent, setIsRequestSent] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  const canSendChatRequest = currentUser?.membershipTier === 'premium' || currentUser?.membershipTier === 'elite';
  const hasReachedDailyLimit = currentUser?.dailyLimits?.chatRequests?.used >= currentUser?.dailyLimits?.chatRequests?.limit;

  const handleSendChatRequest = () => {
    if (!canSendChatRequest) {
      // Handle upgrade prompt
      return;
    }
    
    if (hasReachedDailyLimit) {
      // Handle daily limit reached
      return;
    }

    setIsRequestSent(true);
    onSendChatRequest?.(profile?.id);
  };

  const handleAddToFavorites = () => {
    setIsFavorited(!isFavorited);
    onAddToFavorites?.(profile?.id, !isFavorited);
  };

  const handleReportProfile = (reason) => {
    onReportProfile?.(profile?.id, reason);
    setShowReportModal(false);
  };

  const reportReasons = [
    { value: 'inappropriate_content', label: 'Inappropriate Content' },
    { value: 'fake_profile', label: 'Fake Profile' },
    { value: 'harassment', label: 'Harassment' },
    { value: 'spam', label: 'Spam or Commercial' },
    { value: 'other', label: 'Other' }
  ];

  return (
    <>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="space-y-4">
          {/* Primary Action - Chat Request */}
          <div className="space-y-2">
            {!isRequestSent ? (
              <Button
                variant={canSendChatRequest ? "default" : "outline"}
                size="lg"
                fullWidth
                onClick={handleSendChatRequest}
                disabled={hasReachedDailyLimit}
                iconName={canSendChatRequest ? "MessageCircle" : "Crown"}
                iconPosition="left"
                iconSize={18}
              >
                {canSendChatRequest 
                  ? (hasReachedDailyLimit ? "Daily Limit Reached" : "Send Chat Request")
                  : "Upgrade to Send Messages"
                }
              </Button>
            ) : (
              <div className="flex items-center justify-center p-4 bg-success/10 border border-success/20 rounded-lg">
                <Icon name="Check" size={20} className="text-success mr-2" />
                <span className="text-sm font-medium text-success">Chat Request Sent</span>
              </div>
            )}

            {!canSendChatRequest && (
              <p className="text-xs text-muted-foreground text-center">
                Premium membership required for messaging
              </p>
            )}

            {hasReachedDailyLimit && canSendChatRequest && (
              <p className="text-xs text-muted-foreground text-center">
                You've reached your daily chat request limit
              </p>
            )}
          </div>

          {/* Secondary Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddToFavorites}
              iconName={isFavorited ? "Heart" : "Heart"}
              iconPosition="left"
              iconSize={16}
              className={isFavorited ? "text-error border-error hover:bg-error hover:text-error-foreground" : ""}
            >
              {isFavorited ? "Favorited" : "Add to Favorites"}
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onShareProfile?.(profile?.id)}
              iconName="Share"
              iconPosition="left"
              iconSize={16}
            >
              Share Profile
            </Button>
          </div>

          {/* Report Action */}
          <div className="pt-4 border-t border-border">
            <Button
              variant="ghost"
              size="sm"
              fullWidth
              onClick={() => setShowReportModal(true)}
              iconName="Flag"
              iconPosition="left"
              iconSize={14}
              className="text-error hover:text-error-foreground hover:bg-error"
            >
              Report Profile
            </Button>
          </div>

          {/* Guardian Notice */}
          {profile?.guardianInvolvement === "Highly involved" && (
            <div className="mt-4 p-3 bg-warning/5 border border-warning/20 rounded-lg">
              <div className="flex items-start space-x-2">
                <Icon name="Shield" size={16} className="text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Guardian Oversight</p>
                  <p className="text-xs text-muted-foreground">
                    This profile has active family guardian involvement
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Report Profile</h3>
              <button
                onClick={() => setShowReportModal(false)}
                className="text-muted-foreground hover:text-foreground transition-smooth"
              >
                <Icon name="X" size={20} />
              </button>
            </div>

            <p className="text-sm text-muted-foreground mb-4">
              Please select a reason for reporting this profile. All reports are reviewed by our team.
            </p>

            <div className="space-y-2">
              {reportReasons?.map((reason) => (
                <button
                  key={reason?.value}
                  onClick={() => handleReportProfile(reason?.value)}
                  className="w-full text-left p-3 rounded-lg border border-border hover:bg-muted transition-smooth"
                >
                  <span className="text-sm text-foreground">{reason?.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 flex space-x-3">
              <Button
                variant="outline"
                size="sm"
                fullWidth
                onClick={() => setShowReportModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ActionButtons;