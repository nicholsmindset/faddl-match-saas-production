import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CancellationModal = ({ 
  isOpen, 
  onClose, 
  onConfirmCancellation,
  subscription = {},
  className = "" 
}) => {
  const [selectedReason, setSelectedReason] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showRetentionOffer, setShowRetentionOffer] = useState(false);

  const cancellationReasons = [
    {
      value: 'found_match',
      label: 'Found a suitable match',
      icon: 'Heart'
    },
    {
      value: 'too_expensive',
      label: 'Too expensive',
      icon: 'DollarSign'
    },
    {
      value: 'not_enough_matches',
      label: 'Not enough quality matches',
      icon: 'Users'
    },
    {
      value: 'technical_issues',
      label: 'Technical issues',
      icon: 'AlertCircle'
    },
    {
      value: 'privacy_concerns',
      label: 'Privacy concerns',
      icon: 'Shield'
    },
    {
      value: 'temporary_break',
      label: 'Taking a temporary break',
      icon: 'Pause'
    },
    {
      value: 'other',
      label: 'Other reason',
      icon: 'MessageSquare'
    }
  ];

  const retentionOffers = [
    {
      title: '50% Off Next Month',
      description: 'Continue your premium membership at half price',
      discount: '50%',
      duration: '1 month',
      icon: 'Percent'
    },
    {
      title: 'Free Month Extension',
      description: 'Get an additional month of premium features',
      discount: 'Free',
      duration: '1 month',
      icon: 'Gift'
    }
  ];

  const handleReasonSelect = (reason) => {
    setSelectedReason(reason);
    if (reason === 'too_expensive' || reason === 'temporary_break') {
      setShowRetentionOffer(true);
    } else {
      setShowRetentionOffer(false);
    }
  };

  const handleConfirmCancellation = () => {
    onConfirmCancellation?.({
      reason: selectedReason,
      feedback: feedback,
      timestamp: new Date()
    });
    onClose();
  };

  const handleAcceptOffer = (offer) => {
    // Handle retention offer acceptance
    onClose();
  };

  if (!isOpen) return null;

  const nextBillingDate = subscription?.nextBillingDate 
    ? new Date(subscription.nextBillingDate)?.toLocaleDateString('en-SG', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    : 'N/A';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-error/10 rounded-lg">
                <Icon name="AlertTriangle" size={20} className="text-error" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Cancel Subscription</h3>
                <p className="text-sm text-muted-foreground">
                  We're sorry to see you go
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              iconName="X"
              iconSize={16}
            />
          </div>

          {!showRetentionOffer ? (
            <>
              <div className="mb-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Icon name="Info" size={20} className="text-warning mt-0.5" />
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Before you cancel</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Your premium access will end on {nextBillingDate}</li>
                      <li>• You'll lose access to clear photos and unlimited messaging</li>
                      <li>• Your profile visibility will be reduced significantly</li>
                      <li>• Guardian portal access will be disabled</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-foreground mb-4">
                  Help us improve - Why are you canceling?
                </h4>
                <div className="space-y-3">
                  {cancellationReasons?.map((reason) => (
                    <button
                      key={reason?.value}
                      onClick={() => handleReasonSelect(reason?.value)}
                      className={`
                        w-full flex items-center space-x-3 p-3 rounded-lg border transition-all
                        ${selectedReason === reason?.value
                          ? 'border-primary bg-primary/10' :'border-border hover:bg-muted/50'
                        }
                      `}
                    >
                      <Icon name={reason?.icon} size={16} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">{reason?.label}</span>
                      {selectedReason === reason?.value && (
                        <Icon name="Check" size={16} className="text-primary ml-auto" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {selectedReason === 'other' && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Please tell us more
                  </label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e?.target?.value)}
                    placeholder="Your feedback helps us improve our service..."
                    className="w-full p-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground resize-none"
                    rows={4}
                  />
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  onClick={onClose}
                  fullWidth
                  className="sm:flex-1"
                >
                  Keep Subscription
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleConfirmCancellation}
                  disabled={!selectedReason}
                  fullWidth
                  className="sm:flex-1"
                  iconName="X"
                  iconPosition="left"
                >
                  Cancel Subscription
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6 text-center">
                <div className="p-4 bg-accent/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Icon name="Gift" size={24} className="text-accent" />
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-2">
                  Wait! We have a special offer for you
                </h4>
                <p className="text-muted-foreground">
                  Don't miss out on finding your perfect match
                </p>
              </div>

              <div className="space-y-4 mb-6">
                {retentionOffers?.map((offer, index) => (
                  <div 
                    key={index}
                    className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-accent/10 rounded-lg">
                          <Icon name={offer?.icon} size={16} className="text-accent" />
                        </div>
                        <div>
                          <h5 className="font-medium text-foreground">{offer?.title}</h5>
                          <p className="text-sm text-muted-foreground">{offer?.description}</p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleAcceptOffer(offer)}
                        className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                      >
                        Accept Offer
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="ghost"
                  onClick={handleConfirmCancellation}
                  fullWidth
                  className="sm:flex-1 text-error hover:text-error-foreground hover:bg-error"
                >
                  No Thanks, Cancel Anyway
                </Button>
                <Button
                  variant="outline"
                  onClick={onClose}
                  fullWidth
                  className="sm:flex-1"
                >
                  Keep My Subscription
                </Button>
              </div>
            </>
          )}

          <div className="mt-6 p-3 bg-muted/50 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="Heart" size={16} className="text-primary mt-0.5" />
              <p className="text-xs text-muted-foreground">
                <strong>Remember:</strong> Many of our success stories happened after members stayed committed to their journey. 
                Your perfect match might be just around the corner.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancellationModal;