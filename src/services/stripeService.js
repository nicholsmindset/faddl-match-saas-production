import { loadStripe } from '@stripe/stripe-js';
import { supabase } from '../lib/supabase';

// Initialize Stripe with production publishable key and enhanced error handling
const stripePromise = loadStripe(import.meta.env?.VITE_STRIPE_PUBLISHABLE_KEY, {
  // Add Stripe configuration options to handle policy restrictions
  stripeAccount: undefined,
  apiVersion: '2023-10-16',
  locale: 'en'
});

export const stripeService = {
  // Create payment session for subscription upgrade with enhanced error handling
  createPaymentSession: async (planSlug, userId) => {
    try {
      // Ensure we have required environment variables
      if (!import.meta.env?.VITE_STRIPE_PUBLISHABLE_KEY) {
        throw new Error('Stripe publishable key is not configured');
      }

      const { data, error } = await supabase?.functions?.invoke('create-subscription-payment-intent', {
        body: {
          plan_slug: planSlug,
          user_id: userId,
          success_url: `${window.location?.origin}/payment-success?success=true`,
          cancel_url: `${window.location?.origin}/payment-cancel?canceled=true`
        }
      });

      if (error) {
        console.error('Supabase function error:', error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error creating payment session:', error);
      throw error;
    }
  },

  // Redirect to Stripe Checkout with policy compliance checks
  redirectToCheckout: async (sessionId) => {
    try {
      // Check if payment policy is allowed
      if (typeof navigator?.permissions !== 'undefined') {
        try {
          const permissionResult = await navigator.permissions?.query?.({ name: 'payment-handler' });
          if (permissionResult?.state === 'denied') {
            console.warn('Payment permission denied by browser policy');
          }
        } catch (permissionError) {
          // Permission API might not be available, continue anyway
          console.warn('Cannot check payment permissions:', permissionError);
        }
      }

      const stripe = await stripePromise;
      
      if (!stripe) {
        throw new Error('Stripe failed to load. Check your network connection and permissions policy.');
      }

      const { error } = await stripe?.redirectToCheckout({
        sessionId: sessionId
      });

      if (error) {
        console.error('Stripe checkout error:', error);
        if (error?.message?.includes('permission') || error?.message?.includes('policy')) {
          throw new Error('Payment blocked by browser policy. Please check your browser settings and ensure payments are allowed.');
        }
        throw error;
      }
    } catch (error) {
      console.error('Error redirecting to checkout:', error);
      throw error;
    }
  },

  // Combined function to create session and redirect with enhanced error handling
  upgradeToPremium: async (userId) => {
    try {
      const session = await stripeService?.createPaymentSession('premium', userId);
      if (!session?.session_id) {
        throw new Error('Invalid payment session created');
      }
      await stripeService?.redirectToCheckout(session?.session_id);
    } catch (error) {
      console.error('Error upgrading to premium:', error);
      
      // Provide user-friendly error messages based on error type
      if (error?.message?.includes('permission') || error?.message?.includes('policy')) {
        throw new Error('Payment processing is currently restricted. Please try again or contact support.');
      } else if (error?.message?.includes('network') || error?.message?.includes('CORS')) {
        throw new Error('Network connectivity issue. Please check your connection and try again.');
      }
      
      throw error;
    }
  },

  // Check subscription status from database with better error handling
  checkSubscriptionStatus: async (userId) => {
    try {
      if (!userId) {
        console.warn('No user ID provided for subscription check');
        return null;
      }

      const { data, error } = await supabase?.from('subscriptions')?.select(`
          *,
          subscription_plans (
            name,
            price_sgd,
            features
          )
        `)?.eq('user_id', userId)?.eq('status', 'active')?.single();

      if (error && error?.code !== 'PGRST116') {
        console.error('Database error checking subscription:', error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error checking subscription status:', error);
      return null;
    }
  },

  // Get all subscription plans with error handling
  getSubscriptionPlans: async () => {
    try {
      const { data, error } = await supabase?.from('subscription_plans')?.select('*')?.eq('is_active', true)?.order('price_sgd', { ascending: true });

      if (error) {
        console.error('Database error fetching subscription plans:', error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error('Error fetching subscription plans:', error);
      return [];
    }
  },

  // Update user membership after successful payment
  updateMembershipStatus: async (userId, subscriptionData) => {
    try {
      // Update subscription table
      const { data: subscriptionUpdated, error: subError } = await supabase?.from('subscriptions')?.upsert({
          user_id: userId,
          status: subscriptionData?.status,
          stripe_customer_id: subscriptionData?.stripe_customer_id,
          stripe_subscription_id: subscriptionData?.stripe_subscription_id,
          subscription_type: subscriptionData?.subscription_type,
          amount: subscriptionData?.amount,
          currency: subscriptionData?.currency,
          current_period_start: subscriptionData?.current_period_start,
          current_period_end: subscriptionData?.current_period_end,
          updated_at: new Date()?.toISOString()
        })?.select()?.single();

      if (subError) throw subError;

      // Update user profile
      const profileUpdates = {
        membership_type: subscriptionData?.subscription_type,
        subscription_status: subscriptionData?.status,
        membership_expires_at: subscriptionData?.current_period_end,
        stripe_customer_id: subscriptionData?.stripe_customer_id,
        updated_at: new Date()?.toISOString()
      };

      const { data: profileUpdated, error: profileError } = await supabase?.from('user_profiles')?.update(profileUpdates)?.eq('id', userId)?.select()?.single();

      if (profileError) throw profileError;

      return { subscription: subscriptionUpdated, profile: profileUpdated };
    } catch (error) {
      console.error('Error updating membership status:', error);
      throw error;
    }
  },

  // Get payment history
  getPaymentHistory: async (userId) => {
    try {
      const { data, error } = await supabase?.from('payments')?.select('*')?.eq('user_id', userId)?.order('created_at', { ascending: false });

      if (error) throw error;

      return data || [];
    } catch (error) {
      console.error('Error fetching payment history:', error);
      return [];
    }
  },

  // Cancel subscription
  cancelSubscription: async (subscriptionId) => {
    try {
      // Update subscription status to cancelled
      const { data, error } = await supabase?.from('subscriptions')?.update({ 
          status: 'cancelled',
          updated_at: new Date()?.toISOString()
        })?.eq('id', subscriptionId)?.select()?.single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error cancelling subscription:', error);
      throw error;
    }
  }
};