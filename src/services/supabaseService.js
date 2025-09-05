import { supabase } from '../lib/supabase';

// Profile Management Service
export const profileService = {
  // Get user profile by ID
  async getProfile(userId) {
    const { data, error } = await supabase?.from('user_profiles')?.select(`
        *,
        profile_photos(*)
      `)?.eq('id', userId)?.single();

    return { data, error };
  },

  // Update user profile
  async updateProfile(userId, updates) {
    const { data, error } = await supabase?.from('user_profiles')?.update({
        ...updates,
        updated_at: new Date()?.toISOString(),
      })?.eq('id', userId)?.select()?.single();

    return { data, error };
  },

  // Search profiles with filters
  async searchProfiles(filters = {}) {
    let query = supabase?.from('user_profiles')?.select(`
        *,
        profile_photos!inner(photo_url, is_primary, is_approved)
      `)?.eq('is_active', true)?.eq('profile_visibility', true);

    // Apply filters based on user preferences
    if (filters?.excludeUserId) {
      query = query?.neq('id', filters?.excludeUserId);
    }
    if (filters?.ageMin) {
      query = query?.gte('age', filters?.ageMin);
    }
    if (filters?.ageMax) {
      query = query?.lte('age', filters?.ageMax);
    }
    if (filters?.city) {
      query = query?.eq('city', filters?.city);
    }
    if (filters?.gender) {
      query = query?.eq('gender', filters?.gender);
    }
    if (filters?.religion) {
      query = query?.eq('religion', filters?.religion);
    }
    if (filters?.educationLevels?.length > 0) {
      query = query?.in('education_level', filters?.educationLevels);
    }

    const { data, error } = await query?.order('last_active', { ascending: false })?.limit(filters?.limit || 50);

    return { data, error };
  },
};

// Matching Service
export const matchService = {
  // Create a match between two users
  async createMatch(user1Id, user2Id) {
    const { data, error } = await supabase?.from('matches')?.insert({
        user1_id: user1Id,
        user2_id: user2Id,
        is_active: true,
      })?.select()?.single();

    return { data, error };
  },

  // Get user matches
  async getUserMatches(userId) {
    const { data, error } = await supabase?.from('matches')?.select(`
        *,
        user1:user_profiles!matches_user1_id_fkey(
          id, full_name, age, city, bio, display_name,
          profile_photos(photo_url, is_primary, is_approved)
        ),
        user2:user_profiles!matches_user2_id_fkey(
          id, full_name, age, city, bio, display_name,
          profile_photos(photo_url, is_primary, is_approved)
        )
      `)?.or(`user1_id.eq.${userId},user2_id.eq.${userId}`)?.eq('is_active', true)?.order('matched_at', { ascending: false });

    return { data, error };
  },

  // Remove/deactivate match
  async removeMatch(matchId) {
    const { data, error } = await supabase?.from('matches')?.update({ is_active: false })?.eq('id', matchId)?.select();

    return { data, error };
  },
};

// Messaging Service
export const messagingService = {
  // Get or create conversation between two users
  async getOrCreateConversation(user1Id, user2Id, matchId = null) {
    // First try to find existing conversation
    const { data: existing, error: searchError } = await supabase?.from('conversations')?.select('*')?.or(`and(user1_id.eq.${user1Id},user2_id.eq.${user2Id}),and(user1_id.eq.${user2Id},user2_id.eq.${user1Id})`)?.single();

    if (!searchError && existing) {
      return { data: existing, error: null };
    }

    // Create new conversation
    const { data, error } = await supabase?.from('conversations')?.insert({
        user1_id: user1Id,
        user2_id: user2Id,
        match_id: matchId,
      })?.select()?.single();

    return { data, error };
  },

  // Get conversation messages
  async getMessages(conversationId) {
    const { data, error } = await supabase?.from('messages')?.select(`
        *,
        sender:user_profiles!messages_sender_id_fkey(id, full_name, display_name),
        receiver:user_profiles!messages_receiver_id_fkey(id, full_name, display_name)
      `)?.eq('conversation_id', conversationId)?.order('sent_at', { ascending: true });

    return { data, error };
  },

  // Send message
  async sendMessage(conversationId, senderId, receiverId, content) {
    const { data, error } = await supabase?.from('messages')?.insert({
        conversation_id: conversationId,
        sender_id: senderId,
        receiver_id: receiverId,
        content: content,
        message_type: 'text',
      })?.select()?.single();

    if (!error) {
      // Update conversation last message time
      await supabase?.from('conversations')?.update({ last_message_at: new Date()?.toISOString() })?.eq('id', conversationId);
    }

    return { data, error };
  },

  // Mark messages as read
  async markMessagesAsRead(conversationId, userId) {
    const { data, error } = await supabase?.from('messages')?.update({ 
        read_at: new Date()?.toISOString(),
        status: 'read'
      })?.eq('conversation_id', conversationId)?.eq('receiver_id', userId)?.is('read_at', null);

    return { data, error };
  },
};

// Payment Service
export const paymentService = {
  // Get user subscription details
  async getSubscription(userId) {
    const { data, error } = await supabase?.from('subscriptions')?.select(`
        *,
        subscription_plan:subscription_plans(*)
      `)?.eq('user_id', userId)?.order('created_at', { ascending: false })?.limit(1)?.single();

    return { data, error };
  },

  // Create subscription
  async createSubscription(userId, planId, stripeSubscriptionId) {
    const { data, error } = await supabase?.from('subscriptions')?.insert({
        user_id: userId,
        plan_id: planId,
        stripe_subscription_id: stripeSubscriptionId,
        status: 'active',
      })?.select()?.single();

    return { data, error };
  },

  // Get payment history
  async getPaymentHistory(userId) {
    const { data, error } = await supabase?.from('payments')?.select(`
        *,
        subscription:subscriptions(*)
      `)?.eq('user_id', userId)?.order('created_at', { ascending: false });

    return { data, error };
  },
};

// Guardian Service
export const guardianService = {
  // Get guardian details
  async getGuardianInfo(userId) {
    const { data, error } = await supabase?.from('guardians')?.select(`
        *,
        user_profile:user_profiles(*)
      `)?.eq('user_id', userId)?.single();

    return { data, error };
  },

  // Get guardian oversight summary
  async getOversightSummary() {
    const { data, error } = await supabase?.from('guardian_oversight_summary')?.select('*')?.order('created_at', { ascending: false })?.limit(10);

    return { data, error };
  },

  // Log guardian activity
  async logActivity(guardianId, wardId, activity, details = null) {
    const { data, error } = await supabase?.from('guardian_audit_log')?.insert({
        guardian_id: guardianId,
        ward_id: wardId,
        activity: activity,
        details: details,
      })?.select()?.single();

    return { data, error };
  },
};

// Analytics and Security Service
export const analyticsService = {
  // Log user action
  async logUserAction(userId, action, targetUserId = null, details = null) {
    const { data, error } = await supabase?.from('user_actions')?.insert({
        user_id: userId,
        action: action,
        target_user_id: targetUserId,
        details: details,
      })?.select()?.single();

    return { data, error };
  },

  // Get security events
  async getSecurityEvents(userId) {
    const { data, error } = await supabase?.from('security_events')?.select('*')?.eq('user_id', userId)?.order('created_at', { ascending: false })?.limit(50);

    return { data, error };
  },

  // Track profile view
  async trackProfileView(viewerId, profileId) {
    // Check if user has reached daily limit
    const { data: profile } = await supabase?.from('user_profiles')?.select('daily_profile_views, membership_type')?.eq('id', viewerId)?.single();

    const dailyLimit = profile?.membership_type === 'free' ? 10 : 100;
    
    if (profile?.daily_profile_views >= dailyLimit) {
      return { data: null, error: 'Daily view limit reached' };
    }

    // Record the view
    const { data, error } = await supabase?.from('profile_views')?.insert({
        viewer_id: viewerId,
        viewed_profile_id: profileId,
      })?.select()?.single();

    if (!error) {
      // Increment daily view count
      await supabase?.from('user_profiles')?.update({ daily_profile_views: profile?.daily_profile_views + 1 })?.eq('id', viewerId);
    }

    return { data, error };
  },
};