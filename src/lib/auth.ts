import { supabase } from './supabase-client';
import type { User } from '@/types';

export async function loginAdmin(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;

  // Fetch user profile
  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();

  if (profileError || !profile) {
    throw new Error('User profile not found. Contact administrator.');
  }

  if (!profile.is_active) {
    throw new Error('Your account has been deactivated.');
  }

  // Update last login
  await supabase
    .from('users')
    .update({ last_login: new Date().toISOString() })
    .eq('id', profile.id);

  return { user: data.user, profile: profile as User };
}

export async function logoutAdmin() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function resetPassword(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/admin/login`,
  });
  if (error) throw error;
}

export async function getCurrentUser() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return null;

  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('email', session.user.email)
    .single();

  return profile as User | null;
}

export async function getSession() {
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}
