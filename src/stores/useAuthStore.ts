import { supabase } from '@/lib/supabase';
import { User } from '@/types/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type AuthStore = {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, username: string) => Promise<void>;
    logout: () => void;
    refreshUser: () => Promise<void>;

}




export const useAuthStore = create<AuthStore>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            login: async (email: string, password: string) => {
                try {
                    const { data, error } = await supabase.auth.signInWithPassword({
                        email,
                        password,
                    })
                    if (data && data.user && !error) {
                        const { user } = data;

                        // Fetch profile data
                        const { data: profileData } = await supabase
                            .from('profiles')
                            .select('*')
                            .eq('id', user.id)
                            .single();

                        const newUser: User = {
                            id: user.id,
                            email: user.email!,
                            username: profileData?.username || user.user_metadata.username,
                            bio: profileData?.bio || ''
                        }
                        set({ user: newUser, isAuthenticated: true })
                    }
                } catch (error) {
                    throw error;
                }
            },
            register: async (email: string, password: string, username: string) => {
                try {
                    const { data, error } = await supabase.auth.signUp({
                        email,
                        password,
                        options: {
                            data: {
                                username
                            }
                        }
                    })
                    if (data && data.user && !error) {
                        const { user } = data;
                        const newUser: User = {
                            id: user.id,
                            email: user.email!,
                            username: user.user_metadata.username
                        }
                        set({ user: newUser, isAuthenticated: true })
                    }
                } catch (error) {
                    throw error;
                }
            },
            logout: async () => {
                const { error } = await supabase.auth.signOut();
                if (!error) {
                    set({ user: null, isAuthenticated: false })
                }
            },
            refreshUser: async () => {
                const currentUser = get().user;
                if (!currentUser) return;

                const { data: profileData } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', currentUser.id)
                    .single();

                if (profileData) {
                    set({
                        user: {
                            ...currentUser,
                            username: profileData.username || currentUser.username,
                            bio: profileData.bio || ''
                        }
                    });
                }
            }

        }), {
        name: 'auth-storage',
        storage: createJSONStorage(() => AsyncStorage)
    }
    ))
