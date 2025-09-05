import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { stripeService } from '../../services/stripeService';

const PaymentSuccessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, profile, updateProfile } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [hasUpdated, setHasUpdated] = useState(false);

  const success = searchParams?.get('success') === 'true';
  const canceled = searchParams?.get('canceled') === 'true';
  const sessionId = searchParams?.get('session_id');

  useEffect(() => {
    const processPaymentResult = async () => {
      if (success && user?.id && !hasUpdated) {
        try {
          // Update user membership status after successful payment
          setHasUpdated(true);
          
          // In a real implementation, you would get subscription details from Stripe
          // For now, we'll update to premium membership
          const subscriptionData = {
            subscription_type: 'premium',
            status: 'active',
            current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
            amount: 23,
            currency: 'SGD'
          };

          await stripeService?.updateMembershipStatus(user?.id, subscriptionData);
          
          // Update local profile state
          await updateProfile({
            membership_type: 'premium',
            subscription_status: 'active'
          });

        } catch (error) {
          console.error('Error updating membership after payment:', error);
        }
      }

      // Show loading for 2 seconds to demonstrate processing
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 2000);

      return () => clearTimeout(timer);
    };

    processPaymentResult();
  }, [success, user?.id, hasUpdated, updateProfile]);

  const handleContinue = () => {
    navigate('/user-dashboard');
  };

  const handleTryAgain = () => {
    navigate('/membership-management');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">
            {success ? 'Processing your payment...' : 'Loading...'}
          </p>
        </div>
      </div>
    );
  }

  if (canceled) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="AlertCircle" size={40} className="text-warning" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Payment Canceled
          </h1>
          <p className="text-muted-foreground mb-8">
            Your payment was canceled. No charges have been made to your account.
          </p>
          <div className="space-y-4">
            <Button fullWidth onClick={handleTryAgain}>
              Try Again
            </Button>
            <Button variant="outline" fullWidth onClick={() => navigate('/user-dashboard')}>
              Continue with Free Plan
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="CheckCircle" size={40} className="text-success animate-pulse" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Welcome to Premium!
          </h1>
          <p className="text-muted-foreground mb-6">
            Your payment was successful. You now have access to all premium features including 
            unlimited profile browsing, clear photos, and priority support.
          </p>
          
          {/* Premium Features Unlocked */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8 text-left">
            <h3 className="font-semibold text-foreground mb-4 text-center">
              Premium Features Unlocked:
            </h3>
            <div className="space-y-3">
              {[
                'Unlimited profile browsing',
                'Clear photo access',
                'Advanced search filters',
                'Unlimited messaging',
                'Guardian portal access',
                'Profile verification badge',
                'Priority customer support'
              ]?.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Icon name="Crown" size={16} className="text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <Button 
            fullWidth 
            onClick={handleContinue}
            iconName="ArrowRight"
            iconPosition="right"
          >
            Continue to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  // Default fallback
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="HelpCircle" size={40} className="text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-4">
          Payment Status Unknown
        </h1>
        <p className="text-muted-foreground mb-8">
          We're unable to determine your payment status. Please check your dashboard or contact support.
        </p>
        <div className="space-y-4">
          <Button fullWidth onClick={handleContinue}>
            Go to Dashboard
          </Button>
          <Button variant="outline" fullWidth onClick={() => navigate('/membership-management')}>
            Check Membership Status
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;