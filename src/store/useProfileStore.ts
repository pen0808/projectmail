import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProfileState {
    username: string;
    avatarUrl?: string;
    updateProfile: (updates: Partial<ProfileState>) => void;
}

export const useProfileStore = create<ProfileState>()(
    persist(
        (set) => ({
            username: '',
            avatarUrl: '',
            updateProfile: (updates) => set((state) => ({ ...state, ...updates })),
        }),
        {
            name: 'mailmint_user_profile',
        }
    )
);
