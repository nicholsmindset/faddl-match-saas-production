import React, { useState, useEffect } from 'react';
        import { useNavigate } from 'react-router-dom';
        import { loadStripe } from '@stripe/stripe-js';
        import Icon from '../../components/AppIcon';
        import Button from '../../components/ui/Button';
        import { useAuth } from '../../contexts/AuthContext';
        import { supabase } from '../../lib/supabase';

        // Initialize Stripe
        const stripePromise = loadStripe(import.meta.env?.VITE_STRIPE_PUBLISHABLE_KEY);

        const LandingPage = () => {
          const navigate = useNavigate();
          const { user, profile } = useAuth();
          const [isLoading, setIsLoading] = useState(false);
          const [subscriptionPlans, setSubscriptionPlans] = useState([]);

          // Check if user is a paid member
          const isPaidMember = profile?.membership_type === 'premium' || 
                               profile?.subscription_status === 'active';

          useEffect(() => {
            fetchSubscriptionPlans();
          }, []);

          const fetchSubscriptionPlans = async () => {
            try {
              const { data, error } = await supabase
                ?.from('subscription_plans')
                ?.select('*')
                ?.eq('is_active', true)
                ?.order('price_sgd', { ascending: true });

              if (error) throw error;
              setSubscriptionPlans(data || []);
            } catch (error) {
              console.error('Error fetching subscription plans:', error);
            }
          };

          const handleGetStarted = () => {
            if (user) {
              navigate('/user-dashboard');
            } else {
              navigate('/onboarding-wizard');
            }
          };

          const handleUpgrade = async (planSlug) => {
            if (!user) {
              navigate('/onboarding-wizard');
              return;
            }

            if (planSlug === 'free') {
              navigate('/user-dashboard');
              return;
            }

            if (isPaidMember) {
              navigate('/user-dashboard');
              return;
            }

            setIsLoading(true);

            try {
              // Create payment intent using Supabase Edge Function
              const { data, error } = await supabase?.functions?.invoke('create-subscription-payment-intent', {
                body: {
                  plan_slug: planSlug,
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

          const freePlan = subscriptionPlans?.find(plan => plan?.slug === 'free');
          const premiumPlan = subscriptionPlans?.find(plan => plan?.slug === 'premium');

          return (
            <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
              {/* Hero Section */}
              <div className="relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                  <div className="text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                      Find Your
                      <span className="text-primary"> Perfect Match</span>
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                      Join thousands of singles in Singapore finding meaningful relationships through our 
                      Halal-compliant matrimonial platform designed for Muslim communities.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                      <Button
                        size="lg"
                        onClick={handleGetStarted}
                        iconName="Heart"
                        iconPosition="left"
                        className="min-w-[200px]"
                      >
                        {user ? 'Go to Dashboard' : 'Get Started Free'}
                      </Button>
                      
                      {!user && (
                        <Button
                          size="lg"
                          variant="outline"
                          onClick={() => navigate('/login')}
                          iconName="LogIn"
                          iconPosition="left"
                          className="min-w-[200px]"
                        >
                          Sign In
                        </Button>
                      )}
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Icon name="Shield" size={16} className="text-success" />
                        <span>Halal-compliant</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="Users" size={16} className="text-primary" />
                        <span>10,000+ Members</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="Heart" size={16} className="text-accent" />
                        <span>500+ Successful Matches</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="Award" size={16} className="text-warning" />
                        <span>Singapore's #1</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Features Section */}
              <div className="py-24 bg-card/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                      Why Choose FADDL MATCH?
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                      Experience the most comprehensive and secure matrimonial platform designed specifically 
                      for the Muslim community in Singapore.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                      {
                        icon: 'Shield',
                        title: 'Halal & Secure',
                        description: 'Our platform follows Islamic principles with guardian oversight and secure verification processes.',
                        color: 'text-success'
                      },
                      {
                        icon: 'Search',
                        title: 'Smart Matching',
                        description: 'Advanced filters for religion, education, profession, and lifestyle preferences.',
                        color: 'text-primary'
                      },
                      {
                        icon: 'MessageCircle',
                        title: 'Respectful Communication',
                        description: 'Guided messaging system that encourages meaningful conversations and respect.',
                        color: 'text-accent'
                      },
                      {
                        icon: 'Eye',
                        title: 'Guardian Portal',
                        description: 'Family involvement through our dedicated guardian oversight system.',
                        color: 'text-warning'
                      },
                      {
                        icon: 'Award',
                        title: 'Verified Profiles',
                        description: 'Comprehensive verification process ensures authentic and serious users.',
                        color: 'text-secondary'
                      },
                      {
                        icon: 'Globe',
                        title: 'Singapore Focused',
                        description: 'Specifically designed for the Singaporean Muslim community with local insights.',
                        color: 'text-destructive'
                      }
                    ]?.map((feature, index) => (
                      <div key={index} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                        <div className={`w-12 h-12 ${feature?.color} bg-current/10 rounded-lg flex items-center justify-center mb-4`}>
                          <Icon name={feature?.icon} size={24} className={feature?.color} />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{feature?.title}</h3>
                        <p className="text-muted-foreground">{feature?.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Pricing Section */}
              <div className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                      Choose Your Plan
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                      Start free and upgrade when you're ready to unlock premium features for serious matchmaking.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Free Plan */}
                    {freePlan && (
                      <div className="bg-card border border-border rounded-lg p-8 relative">
                        <div className="text-center mb-8">
                          <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Icon name="User" size={24} className="text-muted-foreground" />
                          </div>
                          <h3 className="text-2xl font-bold text-foreground mb-2">{freePlan?.name}</h3>
                          <div className="mb-4">
                            <span className="text-4xl font-bold text-foreground">Free</span>
                            <span className="text-muted-foreground ml-2">Forever</span>
                          </div>
                          <p className="text-muted-foreground">{freePlan?.description}</p>
                        </div>

                        <div className="space-y-4 mb-8">
                          {freePlan?.features?.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-3">
                              <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>

                        <Button
                          fullWidth
                          variant="outline"
                          onClick={() => handleUpgrade('free')}
                          iconName="ArrowRight"
                          iconPosition="right"
                        >
                          {user ? 'Current Plan' : 'Get Started Free'}
                        </Button>
                      </div>
                    )}

                    {/* Premium Plan */}
                    {premiumPlan && (
                      <div className="bg-card border-2 border-primary rounded-lg p-8 relative">
                        {/* Popular Badge */}
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                            Most Popular
                          </span>
                        </div>

                        <div className="text-center mb-8">
                          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Icon name="Crown" size={24} className="text-primary" />
                          </div>
                          <h3 className="text-2xl font-bold text-foreground mb-2">{premiumPlan?.name}</h3>
                          <div className="mb-4">
                            <span className="text-4xl font-bold text-foreground">SGD {premiumPlan?.price_sgd}</span>
                            <span className="text-muted-foreground ml-2">per month</span>
                          </div>
                          <div className="flex items-center justify-center space-x-2 text-sm text-success mb-2">
                            <Icon name="Shield" size={16} />
                            <span>Halal-compliant billing</span>
                          </div>
                          <p className="text-muted-foreground">{premiumPlan?.description}</p>
                        </div>

                        <div className="space-y-4 mb-8">
                          {premiumPlan?.features?.map((feature, index) => (
                            <div key={index} className="flex items-start space-x-3">
                              <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>

                        {!isPaidMember ? (
                          <Button
                            fullWidth
                            onClick={() => handleUpgrade('premium')}
                            loading={isLoading}
                            iconName="Crown"
                            iconPosition="left"
                          >
                            {isLoading ? 'Processing...' : 'Upgrade to Premium'}
                          </Button>
                        ) : (
                          <Button
                            fullWidth
                            variant="outline"
                            disabled
                          >
                            Current Premium Plan
                          </Button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Plan Comparison */}
                  <div className="mt-16 bg-card border border-border rounded-lg p-8">
                    <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
                      Feature Comparison
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-4 font-medium text-foreground">Features</th>
                            <th className="text-center py-3 px-4 font-medium text-foreground">Free</th>
                            <th className="text-center py-3 px-4 font-medium text-primary">Premium</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {[
                            ['Profile browsing', '5 per day', 'Unlimited'],
                            ['Clear photo access', '❌', '✅'],
                            ['Advanced search', '❌', '✅'],
                            ['Messaging', '3 per day', 'Unlimited'],
                            ['Guardian portal', '❌', '✅'],
                            ['Profile verification badge', '❌', '✅'],
                            ['Priority support', '❌', '✅'],
                            ['Read receipts', '❌', '✅']
                          ]?.map(([feature, free, premium], index) => (
                            <tr key={index}>
                              <td className="py-3 px-4 text-foreground">{feature}</td>
                              <td className="py-3 px-4 text-center text-muted-foreground">{free}</td>
                              <td className="py-3 px-4 text-center text-primary font-medium">{premium}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
              {/* Success Stories */}
              <div className="py-24 bg-card/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                      Success Stories
                    </h2>
                    <p className="text-lg text-muted-foreground">
                      Real couples who found love through FADDL MATCH
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      {
                        names: 'Ahmad & Siti',
                        story: '"We connected through similar values and interests. The guardian portal made our families comfortable with the process."',
                        duration: 'Married after 4 months'
                      },
                      {
                        names: 'Rizwan & Aishah',
                        story: '"The platform\'s focus on Islamic values made us feel secure. Premium features helped us connect meaningfully."',
                        duration: 'Engaged after 6 months'
                      },
                      {
                        names: 'Hakim & Zara',
                        story: '"Clear photos and verified profiles gave us confidence. We found our perfect match within the first month!"',
                        duration: 'Married after 3 months'
                      }
                    ]?.map((story, index) => (
                      <div key={index} className="bg-card border border-border rounded-lg p-6">
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                            <Icon name="Heart" size={20} className="text-primary" />
                          </div>
                          <div className="ml-4">
                            <h4 className="font-semibold text-foreground">{story?.names}</h4>
                            <p className="text-sm text-success">{story?.duration}</p>
                          </div>
                        </div>
                        <p className="text-muted-foreground text-sm italic">{story?.story}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* CTA Section */}
              <div className="py-24 bg-primary text-primary-foreground">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Ready to Find Your Life Partner?
                  </h2>
                  <p className="text-xl mb-8 opacity-90">
                    Join thousands of Singaporean Muslims who trust FADDL MATCH for meaningful connections.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      size="lg"
                      variant="secondary"
                      onClick={handleGetStarted}
                      iconName="Heart"
                      iconPosition="left"
                      className="min-w-[200px]"
                    >
                      {user ? 'Go to Dashboard' : 'Start Free Today'}
                    </Button>
                    {!isPaidMember && (
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={() => handleUpgrade('premium')}
                        loading={isLoading}
                        iconName="Crown"
                        iconPosition="left"
                        className="min-w-[200px] border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                      >
                        {isLoading ? 'Processing...' : 'Try Premium'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        };

        export default LandingPage;