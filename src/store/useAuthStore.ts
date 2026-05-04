import { create } from 'zustand';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '../services/supabase';
import { useEmailStateStore } from './useEmailStateStore';

interface AuthState {
    user: User | null;
    session: Session | null;
    loading: boolean;
    initialized: boolean;
    error: string | null;
    setSession: (session: Session | null) => void;
    initialize: () => Promise<void>;
    signOut: () => Promise<void>;
    forceClearSession: () => void;
    resetAndRedirect: (redirectPath?: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    session: null,
    loading: true,
    initialized: false,
    error: null,
    setSession: (session) => {
        set({
            session,
            user: session?.user ?? null,
            loading: false,
            initialized: true
        });
    },
    initialize: async () => {
        if (!supabase) {
            set({ loading: false, initialized: true });
            return;
        }
        try {
            const { data: { session } } = await supabase.auth.getSession();
            set({
                session,
                user: session?.user ?? null,
                loading: false,
                initialized: true
            });
        } catch (error: any) {
            set({ error: error.message, loading: false, initialized: true });
        }
    },
    signOut: async () => {
        try {
            await supabase.auth.signOut({ scope: 'global' });
        } finally {
            set({
                user: null,
                session: null,
                error: null,
                loading: false,
                initialized: true
            });
        }
    },
    forceClearSession: () => {
        set({
            user: null,
            session: null,
            error: null,
            loading: false,
            initialized: true
        });
    },
    resetAndRedirect: (redirectPath: string = '/login') => {
        set({
            user: null,
            session: null,
            error: null,
            loading: false,
            initialized: true
        });
        window.location.href = redirectPath;
    },
}));

if (typeof window !== 'undefined') {
    supabase?.auth.onAuthStateChange((event: any, session: any) => {
        const store = useAuthStore.getState();
        if (event === 'SIGNED_OUT') {
            store.setSession(null);
            localStorage.removeItem('mailmint-email-cache');
            useEmailStateStore.getState().clearSequence();
        } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
            store.setSession(session);
        } else if (session) {
            store.setSession(session);
        }
    });
}
