import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SUPABASE_URL = 'https://axppdjxhcedoistvilcl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_5RMCcuWgvoBXiHBp8vv94Q_EAdVHhlw';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);

export type UserRole = 'tenant' | 'owner';

export interface User {
  id: string;
  email: string;
  password: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  is_verified: boolean;
}

export const AuthService = {
  // ✅ VALIDATION
  validatePassword: (password: string): { valid: boolean; error?: string } => {
    if (password.length < 6) {
      return { valid: false, error: 'Le mot de passe doit contenir au moins 6 caractères.' };
    }
    return { valid: true };
  },

  // ✅ INSCRIPTION
  signup: async (
    email: string,
    password: string,
    fullName: string,
    role: UserRole,
    phone?: string
  ): Promise<{ success: boolean; user?: User; error?: string }> => {
    try {
      // Validation
      const passwordCheck = AuthService.validatePassword(password);
      if (!passwordCheck.valid) {
        return { success: false, error: passwordCheck.error };
      }

      // Vérifier si l'email existe déjà
      const { data: existingUser } = await supabase
        .from('users')
        .select('email')
        .eq('email', email)
        .single();

      if (existingUser) {
        return { 
          success: false, 
          error: 'Cet email est déjà utilisé. Veuillez vous connecter.' 
        };
      }

      // Créer l'utilisateur dans la table users (avec password en clair)
      const { data: newUser, error: insertError } = await supabase
        .from('users')
        .insert({
          email: email,
          password: password, // Stocké en clair dans la table
          full_name: fullName,
          phone: phone || null,
          role: role,
          is_verified: false,
        })
        .select()
        .single();

      if (insertError) {
        console.error('Insert error:', insertError);
        if (insertError.code === '23505') {
          return { success: false, error: 'Cet email est déjà utilisé.' };
        }
        throw insertError;
      }

      const user: User = {
        id: newUser.id,
        email: newUser.email,
        password: newUser.password,
        full_name: newUser.full_name,
        phone: newUser.phone || undefined,
        role: newUser.role,
        is_verified: newUser.is_verified,
      };

      // Sauvegarder la session localement
      await AsyncStorage.setItem('@current_user', JSON.stringify(user));

      return { success: true, user };
    } catch (error: any) {
      console.error('Signup error:', error);
      return { success: false, error: error.message };
    }
  },

  // ✅ CONNEXION (vérifie email + password dans la table)
  login: async (
    email: string,
    password: string
  ): Promise<{ success: boolean; user?: User; error?: string }> => {
    try {
      // Chercher l'utilisateur avec le bon email ET le bon mot de passe
      const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .eq('password', password)
        .single();

      if (error || !user) {
        // Vérifier si c'est un problème d'email ou de mot de passe
        const { data: emailExists } = await supabase
          .from('users')
          .select('email')
          .eq('email', email)
          .single();

        if (!emailExists) {
          return { success: false, error: 'Aucun compte trouvé avec cet email.' };
        }
        return { success: false, error: 'Mot de passe incorrect.' };
      }

      const loggedUser: User = {
        id: user.id,
        email: user.email,
        password: user.password,
        full_name: user.full_name,
        phone: user.phone || undefined,
        role: user.role,
        is_verified: user.is_verified,
      };

      // Sauvegarder la session
      await AsyncStorage.setItem('@current_user', JSON.stringify(loggedUser));

      return { success: true, user: loggedUser };
    } catch (error: any) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    }
  },

  // ✅ UTILISATEUR ACTUEL
  getCurrentUser: async (): Promise<User | null> => {
    try {
      const json = await AsyncStorage.getItem('@current_user');
      return json ? JSON.parse(json) : null;
    } catch {
      return null;
    }
  },

  // ✅ DÉCONNEXION
  logout: async (): Promise<void> => {
    await AsyncStorage.removeItem('@current_user');
  },

  // ✅ METTRE À JOUR LE PROFIL
  updateProfile: async (userId: string, updates: Partial<User>): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', userId);

      if (error) return false;

      // Mettre à jour la session locale
      const currentUser = await AuthService.getCurrentUser();
      if (currentUser && currentUser.id === userId) {
        const updatedUser = { ...currentUser, ...updates };
        await AsyncStorage.setItem('@current_user', JSON.stringify(updatedUser));
      }

      return true;
    } catch {
      return false;
    }
  },

  // ✅ CHANGER LE MOT DE PASSE
  changePassword: async (userId: string, oldPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const passwordCheck = AuthService.validatePassword(newPassword);
      if (!passwordCheck.valid) {
        return { success: false, error: passwordCheck.error };
      }

      // Vérifier l'ancien mot de passe
      const { data: user } = await supabase
        .from('users')
        .select('password')
        .eq('id', userId)
        .single();

      if (!user || user.password !== oldPassword) {
        return { success: false, error: 'Ancien mot de passe incorrect.' };
      }

      // Mettre à jour
      const { error } = await supabase
        .from('users')
        .update({ password: newPassword })
        .eq('id', userId);

      if (error) return { success: false, error: error.message };

      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};