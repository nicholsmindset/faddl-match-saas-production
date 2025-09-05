import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MembershipTierCard from './components/MembershipTierCard';
import SubscriptionStatus from './components/SubscriptionStatus';
import PaymentHistory from './components/PaymentHistory';
import PaymentMethodManager from './components/PaymentMethodManager';
import FeatureComparison from './components/FeatureComparison';
import CancellationModal from './components/CancellationModal';
import { stripeService } from '../../services/stripeService';
import { useAuth } from '../../contexts/AuthContext';

const MembershipManagement = () => {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showCancellationModal, setShowCancellationModal] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [subscriptionData, setSubscriptionData] = useState(null);
  const [subscriptionPlans, setSubscriptionPlans] = useState([]);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: 'LayoutDashboard'
    },
    {
      id: 'billing',
      label: 'Billing & Payments',
      icon: 'CreditCard'
    },
    {
      id: 'features',
      label: 'Feature Comparison',
      icon: 'List'
    }
  ];

  useEffect(() => {
    loadData();
    document.title = 'Membership Management - FADDL MATCH';
  }, [user?.id]);

  const loadData = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      
      // Add timeout and better error handling for API calls
      const timeout = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Request timeout')), 10000)
      );

      const [subscription, plans, payments] = await Promise.race([
        Promise.all([
          stripeService?.checkSubscriptionStatus(user?.id),
          stripeService?.getSubscriptionPlans(),
          stripeService?.getPaymentHistory(user?.id)
        ]),
        timeout
      ]);

      setSubscriptionData(subscription);
      setSubscriptionPlans(plans);
      setPaymentHistory(payments);
    } catch (error) {
      console.error('Error loading membership data:', error);
      
      // Set fallback data to prevent infinite loading
      setSubscriptionData(null);
      setSubscriptionPlans([]);
      setPaymentHistory([]);
      
      // Optional: Show user-friendly error message
      if (error?.message?.includes('timeout')) {
        console.warn('Data loading timed out, using fallback data');
      } else if (error?.message?.includes('policy') || error?.message?.includes('CORS')) {
        console.warn('Browser policy restriction detected, some features may be limited');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = async (tier) => {
    if (!user?.id || tier === profile?.membership_type) return;

    try {
      setIsProcessingPayment(true);
      await stripeService?.upgradeToPremium(user?.id);
    } catch (error) {
      console.error('Error upgrading subscription:', error);
      
      // Provide specific error messages based on error type
      let errorMessage = 'Failed to start payment process. Please try again.';
      
      if (error?.message?.includes('permission') || error?.message?.includes('policy')) {
        errorMessage = 'Payment processing is currently restricted by your browser settings. Please enable payments and try again.';
      } else if (error?.message?.includes('network') || error?.message?.includes('CORS')) {
        errorMessage = 'Network connectivity issue. Please check your connection and try again.';
      } else if (error?.message?.includes('timeout')) {
        errorMessage = 'The request timed out. Please try again.';
      }
      
      alert(errorMessage);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleManagePayment = () => {
    setActiveTab('billing');
  };

  const handleCancelSubscription = () => {
    setShowCancellationModal(true);
  };

  const handleConfirmCancellation = async (cancellationData) => {
    try {
      if (subscriptionData?.id) {
        await stripeService?.cancelSubscription(subscriptionData?.id);
        // Reload data to reflect changes
        await loadData();
        setShowCancellationModal(false);
        alert('Subscription cancelled successfully');
      }
    } catch (error) {
      console.error('Error cancelling subscription:', error);
      alert('Failed to cancel subscription. Please try again.');
    }
  };

  const handleDownloadReceipt = (transaction) => {
    // Open receipt URL in new tab
    if (transaction?.receipt_url) {
      window.open(transaction?.receipt_url, '_blank');
    }
  };

  const handleAddPaymentMethod = (paymentData) => {
    console.log('Adding payment method:', paymentData);
    // This would typically integrate with Stripe's payment method APIs
  };

  const handleUpdatePaymentMethod = (paymentMethodId, updateData) => {
    console.log('Updating payment method:', paymentMethodId, updateData);
  };

  const handleDeletePaymentMethod = (paymentMethodId) => {
    console.log('Deleting payment method:', paymentMethodId);
  };

  const handleSetDefaultPaymentMethod = (paymentMethodId) => {
    console.log('Setting default payment method:', paymentMethodId);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading membership data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/user-dashboard')}
                iconName="ArrowLeft"
                iconPosition="left"
                size="sm"
              >
                Back to Dashboard
              </Button>
              <div className="h-6 w-px bg-border"></div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Membership Management</h1>
                <p className="text-sm text-muted-foreground">
                  Manage your subscription and billing preferences
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">
                  {profile?.membership_type?.charAt(0)?.toUpperCase() + profile?.membership_type?.slice(1)} Member
                </p>
                <p className="text-xs text-muted-foreground">
                  Since {new Date(profile?.created_at)?.toLocaleDateString('en-SG', { month: 'short', year: 'numeric' })}
                </p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name="Crown" size={20} className="text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Navigation Tabs */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`
                  flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors
                  ${activeTab === tab?.id
                    ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                  }
                `}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Current Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <SubscriptionStatus
                subscription={subscriptionData}
                onManagePayment={handleManagePayment}
                onCancelSubscription={handleCancelSubscription}
              />
              
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Your Benefits</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-success/10 rounded-lg">
                      <Icon name="Eye" size={24} className="text-success mx-auto mb-2" />
                      <p className="text-2xl font-bold text-foreground">
                        {profile?.membership_type === 'premium' ? '∞' : '10/day'}
                      </p>
                      <p className="text-xs text-muted-foreground">Profile Views</p>
                    </div>
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <Icon name="MessageCircle" size={24} className="text-primary mx-auto mb-2" />
                      <p className="text-2xl font-bold text-foreground">
                        {profile?.membership_type === 'premium' ? '∞' : '3/day'}
                      </p>
                      <p className="text-xs text-muted-foreground">Messages</p>
                    </div>
                    <div className="text-center p-4 bg-accent/10 rounded-lg">
                      <Icon name="Camera" size={24} className="text-accent mx-auto mb-2" />
                      <p className="text-sm font-bold text-foreground">
                        {profile?.membership_type === 'premium' ? 'Clear' : 'Blurred'}
                      </p>
                      <p className="text-xs text-muted-foreground">Photo Access</p>
                    </div>
                    <div className="text-center p-4 bg-warning/10 rounded-lg">
                      <Icon name="Shield" size={24} className="text-warning mx-auto mb-2" />
                      <p className="text-sm font-bold text-foreground">
                        {profile?.membership_type === 'premium' ? 'Active' : 'Limited'}
                      </p>
                      <p className="text-xs text-muted-foreground">Guardian Portal</p>
                    </div>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon name="Quote" size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground mb-2">
                        "Premium membership helped me find my life partner within 3 months. The clear photos and unlimited messaging made all the difference."
                      </p>
                      <p className="text-xs text-muted-foreground">
                        - Sarah M., Singapore
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Plan Comparison */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Choose Your Plan</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <MembershipTierCard
                  tier="basic"
                  isCurrentTier={profile?.membership_type === 'free'}
                  onUpgrade={handleUpgrade}
                />
                <MembershipTierCard
                  tier="premium"
                  isCurrentTier={profile?.membership_type === 'premium'}
                  onUpgrade={handleUpgrade}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="space-y-8">
            <PaymentMethodManager
              onAddPaymentMethod={handleAddPaymentMethod}
              onUpdatePaymentMethod={handleUpdatePaymentMethod}
              onDeletePaymentMethod={handleDeletePaymentMethod}
              onSetDefault={handleSetDefaultPaymentMethod}
            />
            
            <PaymentHistory
              payments={paymentHistory}
              onDownloadReceipt={handleDownloadReceipt}
            />
          </div>
        )}

        {activeTab === 'features' && (
          <div className="space-y-8">
            <FeatureComparison />
            
            {profile?.membership_type !== 'premium' && (
              <div className="text-center">
                <div className="bg-card border border-border rounded-lg p-8">
                  <div className="max-w-md mx-auto">
                    <div className="p-4 bg-primary/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <Icon name="Crown" size={24} className="text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Ready to Upgrade?
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Join thousands of successful matches with Premium membership
                    </p>
                    <Button
                      variant="default"
                      size="lg"
                      onClick={() => handleUpgrade('premium')}
                      loading={isProcessingPayment}
                      iconName="Crown"
                      iconPosition="left"
                    >
                      {isProcessingPayment ? 'Processing...' : 'Upgrade to Premium'}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Cancellation Modal */}
      <CancellationModal
        isOpen={showCancellationModal}
        onClose={() => setShowCancellationModal(false)}
        onConfirmCancellation={handleConfirmCancellation}
        subscription={subscriptionData}
      />
      {/* Processing Overlay */}
      {isProcessingPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Processing Payment</h3>
            <p className="text-sm text-muted-foreground">
              Redirecting to secure payment gateway...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MembershipManagement;