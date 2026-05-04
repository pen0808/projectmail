import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Shared/Button';
import { useAuthStore } from '../store/useAuthStore';
import { supabase } from '../services/supabase';
import { UserCheck } from 'lucide-react';

type CallbackState = 'resolving' | 'existing' | 'new-user';

export default function AuthCallback() {
    const { initialize } = useAuthStore();
    const navigate = useNavigate();
    const [state, setState] = useState<CallbackState>('resolving');
    const processed = useRef(false);

    const processAuthResult = async () => {
        if (processed.current) return;

        // Intentional delay so user can read the content
        await new Promise(resolve => setTimeout(resolve, 2500));

        await initialize();

        const { data: { session: freshSession } } = await supabase.auth.getSession();

        if (!freshSession?.user) {
            processed.current = true;
            navigate('/signup', { replace: true });
            return;
        }

        const currentUser = freshSession.user;
        processed.current = true;

        const createdAt = new Date(currentUser.created_at).getTime();
        const now = Date.now();
        const ageInMinutes = (now - createdAt) / (1000 * 60);

        if (ageInMinutes < 2) {
            // New user - keep session, navigate to onboarding with flag
            setState('new-user');
        } else {
            // Existing user - sign out first
            await supabase.auth.signOut({ scope: 'global' });
            setState('existing');
        }
    };

    useEffect(() => {
        processAuthResult();
    }, []);

    // Auto-redirect based on account status
    useEffect(() => {
        if (state === 'new-user') {
            // New user - go to onboarding with flag
            const timer = setTimeout(() => navigate('/onboarding?from=google-signup', { replace: true }), 2000);
            return () => clearTimeout(timer);
        }
        if (state === 'existing') {
            // Existing user - go to login with flag to skip session check
            const timer = setTimeout(() => navigate('/login?from=existing-account', { replace: true }), 5000);
            return () => clearTimeout(timer);
        }
    }, [state, navigate]);

    const isResolving = state === 'resolving';
    const isExisting = state === 'existing';
    const isNewUser = state === 'new-user';

    // Single centered layout — content transitions in-place
    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: 'var(--sys-color-bg-page)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
        }}>
            <div style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>

                {/* Icon area — spinner while resolving, checkmark once confirmed */}
                <div
                    style={{
                        width: '64px',
                        height: '64px',
                        backgroundColor: 'var(--sys-color-primary-tint)',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 24px',
                        transition: 'background-color 0.3s ease',
                    }}
                >
                    {isResolving ? (
                        <div
                            style={{
                                width: '28px',
                                height: '28px',
                                border: '3px solid var(--sys-color-primary-tint)',
                                borderTopColor: 'var(--sys-color-primary)',
                                borderRadius: '50%',
                                animation: 'spin 0.9s linear infinite',
                            }}
                        />
                    ) : (
                        <UserCheck size={32} color="var(--sys-color-primary)" />
                    )}
                </div>

                {/* Heading */}
                <h1 className="auth-heading" style={{ fontSize: '24px', marginBottom: '12px' }}>
                    {isResolving
                        ? 'Checking your Google account…'
                        : isExisting
                            ? 'Account already exists'
                            : 'Welcome!'}
                </h1>

                {/* Body */}
                <p className="auth-subheading" style={{ marginBottom: '32px' }}>
                    {isResolving
                        ? 'We\'re verifying whether this Google account is linked to MailMint.'
                        : isExisting
                            ? 'This Google account is already linked to MailMint. Redirecting you to the login page...'
                            : 'Setting up your account...'}
                </p>

                {/* Countdown bar + CTA — only shown once state is confirmed */}
                {!isResolving && (
                    <>
                        <div
                            style={{
                                height: '3px',
                                backgroundColor: 'var(--sys-color-neutral-200)',
                                borderRadius: '999px',
                                overflow: 'hidden',
                                marginBottom: '32px',
                            }}
                        >
                            <div
                                style={{
                                    height: '100%',
                                    backgroundColor: 'var(--sys-color-primary)',
                                    borderRadius: '999px',
                                    animation: isNewUser ? 'countdown-bar 2s linear forwards' : 'countdown-bar 5s linear forwards',
                                }}
                            />
                        </div>

                        <Button
                            fullWidth
                            onClick={() => navigate(isNewUser ? '/onboarding' : '/login', { replace: true })}
                        >
                            Continue
                        </Button>
                    </>
                )}
            </div>
        </div>
    );
}
