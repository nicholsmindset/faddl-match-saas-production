import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SubscriptionStatus = ({ 
  subscription = {}, 
  onManagePayment, 
  onCancelSubscription,
  className = "" 
}) => {
  const {
    status = 'inactive',
    currentPeriodStart = new Date(),
    currentPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    nextBillingDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    amount = 23,
    currency = 'SGD',
    paymentMethod = {},
    autoRenew = true
  } = subscription;

  const statusConfig = {
    active: {
      color: 'text-success',
      bgColor: 'bg-success/10',
      icon: 'CheckCircle',
      label: 'Active'
    },
    past_due: {
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      icon: 'AlertCircle',
      label: 'Payment Due'
    },
    canceled: {
      color: 'text-error',
      bgColor: 'bg-error/10',
      icon: 'XCircle',
      label: 'Canceled'
    },
    inactive: {
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
      icon: 'Circle',
      label: 'Inactive'
    }
  };

  const config = statusConfig?.[status] || statusConfig?.inactive;

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-SG', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getDaysUntilRenewal = () => {
    const now = new Date();
    const renewal = new Date(nextBillingDate);
    const diffTime = renewal - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilRenewal = getDaysUntilRenewal();

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Subscription Status</h3>
        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${config?.bgColor}`}>
          <Icon name={config?.icon} size={16} className={config?.color} />
          <span className={`text-sm font-medium ${config?.color}`}>
            {config?.label}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Current Plan</label>
            <p className="text-lg font-semibold text-foreground">Premium Membership</p>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">Monthly Cost</label>
            <p className="text-lg font-semibold text-foreground">
              {currency} {amount?.toFixed(2)}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">Billing Cycle</label>
            <p className="text-sm text-foreground">
              {formatDate(currentPeriodStart)} - {formatDate(currentPeriodEnd)}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Next Billing Date</label>
            <p className="text-lg font-semibold text-foreground">
              {formatDate(nextBillingDate)}
            </p>
            {status === 'active' && (
              <p className="text-sm text-muted-foreground">
                {daysUntilRenewal > 0 
                  ? `${daysUntilRenewal} days remaining`
                  : 'Renews today'
                }
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">Auto-Renewal</label>
            <div className="flex items-center space-x-2">
              <Icon 
                name={autoRenew ? "CheckCircle" : "XCircle"} 
                size={16} 
                className={autoRenew ? "text-success" : "text-error"} 
              />
              <span className="text-sm text-foreground">
                {autoRenew ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>

          {paymentMethod?.last4 && (
            <div>
              <label className="text-sm font-medium text-muted-foreground">Payment Method</label>
              <div className="flex items-center space-x-2">
                <Icon name="CreditCard" size={16} className="text-muted-foreground" />
                <span className="text-sm text-foreground">
                  •••• •••• •••• {paymentMethod?.last4}
                </span>
                <span className="text-xs text-muted-foreground">
                  {paymentMethod?.brand?.toUpperCase()}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
      {status === 'past_due' && (
        <div className="mb-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-1">Payment Required</h4>
              <p className="text-sm text-muted-foreground">
                Your payment is overdue. Please update your payment method to continue enjoying premium features.
              </p>
            </div>
          </div>
        </div>
      )}
      {status === 'canceled' && (
        <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="XCircle" size={20} className="text-error mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-1">Subscription Canceled</h4>
              <p className="text-sm text-muted-foreground">
                Your premium access will end on {formatDate(currentPeriodEnd)}. You can reactivate anytime.
              </p>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={onManagePayment}
          iconName="CreditCard"
          iconPosition="left"
          className="flex-1"
        >
          Manage Payment Method
        </Button>
        
        {status === 'active' && (
          <Button
            variant="ghost"
            onClick={onCancelSubscription}
            iconName="X"
            iconPosition="left"
            className="flex-1 text-error hover:text-error-foreground hover:bg-error"
          >
            Cancel Subscription
          </Button>
        )}
      </div>
      <div className="mt-4 p-3 bg-muted/50 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Shield" size={16} className="text-primary mt-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">
              <strong>PDPA Compliant:</strong> Your payment information is securely processed and stored in compliance with Singapore's Personal Data Protection Act. We never store your full card details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionStatus;