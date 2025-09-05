import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

// Custom hook for fetching user profiles with filtering
export const useUserProfiles = (filters = {}) => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        let query = supabase?.from('user_profiles')?.select(`
            *,
            profile_photos!inner(photo_url, is_primary, is_approved)
          `)?.eq('is_active', true)?.eq('profile_visibility', true)?.order('last_active', { ascending: false });

        // Apply filters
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
        if (filters?.membershipType) {
          query = query?.eq('membership_type', filters?.membershipType);
        }

        const { data, error } = await query?.limit(20);

        if (error) throw error;

        setProfiles(data || []);
      } catch (err) {
        setError(err?.message);
        console.error('Error fetching profiles:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, [filters]);

  return { profiles, loading, error };
};

// Custom hook for user matches
export const useMatches = () => {
  const { user } = useAuth();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?.id) return;

    const fetchMatches = async () => {
      try {
        const { data, error } = await supabase?.from('matches')?.select(`
            *,
            user1:user_profiles!matches_user1_id_fkey(
              id, full_name, age, city, bio,
              profile_photos(photo_url, is_primary, is_approved)
            ),
            user2:user_profiles!matches_user2_id_fkey(
              id, full_name, age, city, bio,
              profile_photos(photo_url, is_primary, is_approved)
            )
          `)?.or(`user1_id.eq.${user?.id},user2_id.eq.${user?.id}`)?.eq('is_active', true)?.order('matched_at', { ascending: false });

        if (error) throw error;

        setMatches(data || []);
      } catch (err) {
        setError(err?.message);
        console.error('Error fetching matches:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [user?.id]);

  return { matches, loading, error };
};

// Custom hook for conversations and messages
export const useConversations = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?.id) return;

    const fetchConversations = async () => {
      try {
        const { data, error } = await supabase?.from('conversations')?.select(`
            *,
            user1:user_profiles!conversations_user1_id_fkey(
              id, full_name, display_name,
              profile_photos(photo_url, is_primary, is_approved)
            ),
            user2:user_profiles!conversations_user2_id_fkey(
              id, full_name, display_name,
              profile_photos(photo_url, is_primary, is_approved)
            ),
            messages(content, sent_at, sender_id, status)
          `)?.or(`user1_id.eq.${user?.id},user2_id.eq.${user?.id}`)?.eq('is_archived', false)?.order('last_message_at', { ascending: false });

        if (error) throw error;

        setConversations(data || []);
      } catch (err) {
        setError(err?.message);
        console.error('Error fetching conversations:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();

    // Subscribe to real-time updates
    const channel = supabase?.channel('conversations')?.on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'conversations' },
        (payload) => {
          if (payload?.new?.user1_id === user?.id || payload?.new?.user2_id === user?.id) {
            fetchConversations(); // Refresh conversations
          }
        }
      )?.on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'messages' },
        () => {
          fetchConversations(); // Refresh when new messages arrive
        }
      )?.subscribe();

    return () => supabase?.removeChannel(channel);
  }, [user?.id]);

  return { conversations, loading, error };
};

// Custom hook for sending messages
export const useMessaging = () => {
  const { user } = useAuth();

  const sendMessage = async (conversationId, receiverId, content) => {
    try {
      const { data, error } = await supabase?.from('messages')?.insert({
          conversation_id: conversationId,
          sender_id: user?.id,
          receiver_id: receiverId,
          content: content,
          message_type: 'text',
        })?.select()?.single();

      if (error) throw error;

      // Update conversation's last_message_at
      await supabase?.from('conversations')?.update({ last_message_at: new Date()?.toISOString() })?.eq('id', conversationId);

      return { data, error: null };
    } catch (error) {
      console.error('Error sending message:', error);
      return { data: null, error };
    }
  };

  return { sendMessage };
};

// Custom hook for profile photo upload
export const useProfilePhotos = () => {
  const { user } = useAuth();

  const uploadPhoto = async (file, isMainPhoto = false) => {
    try {
      const fileExt = file?.name?.split('.')?.pop();
      const fileName = `${user?.id}/${Date.now()}.${fileExt}`;

      // Upload to Supabase storage
      const { data: uploadData, error: uploadError } = await supabase?.storage?.from('profile-images')?.upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase?.storage?.from('profile-images')?.getPublicUrl(fileName);

      // Save photo record to database
      const { data, error } = await supabase?.from('profile_photos')?.insert({
          user_id: user?.id,
          photo_url: publicUrl,
          is_primary: isMainPhoto,
          is_approved: true, // Auto-approve for now
          display_order: isMainPhoto ? 0 : 1,
        })?.select()?.single();

      if (error) throw error;

      return { data, error: null };
    } catch (error) {
      console.error('Error uploading photo:', error);
      return { data: null, error };
    }
  };

  const deletePhoto = async (photoId, photoUrl) => {
    try {
      // Extract file path from URL
      const urlParts = photoUrl?.split('/');
      const fileName = urlParts?.slice(-2)?.join('/'); // user_id/filename

      // Delete from storage
      if (fileName) {
        await supabase?.storage?.from('profile-images')?.remove([fileName]);
      }

      // Delete from database
      const { error } = await supabase?.from('profile_photos')?.delete()?.eq('id', photoId)?.eq('user_id', user?.id);

      if (error) throw error;

      return { error: null };
    } catch (error) {
      console.error('Error deleting photo:', error);
      return { error };
    }
  };

  return { uploadPhoto, deletePhoto };
};