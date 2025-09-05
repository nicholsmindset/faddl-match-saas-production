import React, { useState } from 'react';
        import { useNavigate } from 'react-router-dom';
        import { loadStripe } from '@stripe/stripe-js';
        import Button from './Button';
        import { useAuth } from '../../contexts/AuthContext';
        import { supabase } from '../../lib/supabase';

        // Initialize Stripe
        const stripePromise = loadStripe(import.meta.env?.VITE_STRIPE_PUBLISHABLE_KEY);

        const UpgradeButton = ({ 
          variant = "default", 
          size = "default", 
          className = "", 
          children = "Upgrade to Premium",
          iconName = "Crown",
          iconPosition = "left",
          disabled = false,
          ...props 
        }) => {
          const navigate = useNavigate();
          const { user, profile } = useAuth();
          const [isLoading, setIsLoading] = useState(false);

          // Check if user is a paid member - if so, don't show upgrade button
          const isPaidMember = profile?.membership_type === 'premium' || 
                               profile?.subscription_status === 'active';

          // Don't render the button if user is already a paid member
          if (isPaidMember) {
            return null;
          }

          const handleUpgrade = async () => {
            if (!user) {
              navigate('/landing');
              return;
            }

            setIsLoading(true);

            try {
              // Create payment intent using Supabase Edge Function
              const { data, error } = await supabase?.functions?.invoke('create-subscription-payment-intent', {
                body: {
                  plan_slug: 'premium',
                  user_id: user?.id
                }
              });

              if (error) throw error;

              const stripe = await stripePromise;
              const { error: stripeError } = await stripe?.redirectToCheckout({
                sessionId: data?.session_id
              });

              if (stripeError) {
                console.error('Stripe checkout error:', stripeError);
              }
            } catch (error) {
              console.error('Payment setup error:', error);
            } finally {
              setIsLoading(false);
            }
          };

          return (
            <Button
              variant={variant}
              size={size}
              className={className}
              onClick={handleUpgrade}
              loading={isLoading}
              disabled={disabled || isLoading}
              iconName={iconName}
              iconPosition={iconPosition}
              {...props}
            >
              {isLoading ? 'Processing...' : children}
            </Button>
          );
        };

        export default UpgradeButton;