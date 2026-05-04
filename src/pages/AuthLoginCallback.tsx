import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Shared/Button';
import { useAuthStore } from '../store/useAuthStore';
import { SearchX } from 'lucide-react';

export default function AuthLoginCallback() {
    const { initialized } = useAuthStore();
    const navigate = useNavigate();
    const [status, setStatus] = useState<'resolving' | 'existing' | 'not-linked'>('resolving');
    const [progress, setProgress] = useState(0);
    const processed = useRef(false);

    useEffect(() => {
        if (!initialized) return;

        if (processed.current) return;

        if (status !== 'resolving') return;

        // Mark as processed - navigation happens after progress completes
        processed.current = true;
    }, [initialized, status]);

    // Loading progress animation
    useEffect(() => {
        if (!initialized || status !== 'resolving') return;

        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 60);

        return () => clearInterval(interval);
    }, [initialized, status]);

    // Check session and navigate after progress completes
    useEffect(() => {
        if (progress < 100) return;
        if (status !== 'resolving') return;
        if (!initialized) return;

        // Check if session exists after OAuth callback is processed
        const checkSession = () => {
            const currentSession = useAuthStore.getState().session;
            if (currentSession) {
                navigate('/app', { replace: true });
            } else {
                // No session found - show not-linked state
                setStatus('not-linked');
            }
        };

        // Small delay to allow Supabase to process the OAuth callback
        const timer = setTimeout(checkSession, 500);
        return () => clearTimeout(timer);
    }, [progress, initialized, navigate, status]);

    // Still resolving
    if (!initialized || status === 'resolving') {
        return (
            <div style={{
                minHeight: '100vh',
                backgroundColor: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
            }}>
                <div style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
                    <img
                        src="/continue-with-google-login.png"
                        alt=""
                        style={{ width: '340px', height: 'auto', marginBottom: '24px' }}
                    />
                    <h1 style={{
                        fontFamily: '"Bricolage Grotesque", sans-serif',
                        fontWeight: 700,
                        fontSize: '22px',
                        color: '#212529',
                        marginBottom: '8px',
                    }}>
                        One moment…
                    </h1>
                    <p style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '14px',
                        color: '#6C757D',
                        marginBottom: '20px',
                    }}>
                        Signing you in
                    </p>
                    <div style={{
                        maxWidth: '320px',
                        height: '4px',
                        backgroundColor: '#E6FAF9',
                        borderRadius: '99px',
                        margin: '0 auto 12px',
                        overflow: 'hidden',
                    }}>
                        <div style={{
                            height: '100%',
                            width: `${progress}%`,
                            backgroundColor: '#0DB5A7',
                            borderRadius: '99px',
                            transition: 'width 0.05s linear',
                        }} />
                    </div>
                    <p style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '11px',
                        color: '#ADB5BD',
                    }}>
                        This usually takes just a second.
                    </p>
                </div>
            </div>
        );
    }

    // New / unlinked Google account — show "No account found"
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
                <div
                    style={{
                        width: '64px',
                        height: '64px',
                        backgroundColor: 'var(--sys-color-warning-tint, #FFF7ED)',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 24px',
                    }}
                >
                    <SearchX size={32} color="var(--sys-color-warning-text, #B45309)" />
                </div>

                <h1 className="auth-heading" style={{ fontSize: '24px', marginBottom: '12px' }}>
                    No account found
                </h1>
                <p className="auth-subheading" style={{ marginBottom: '32px' }}>
                    We couldn't find a MailMint account linked to this Google account. Please create an account first.
                </p>

                <Button fullWidth onClick={() => navigate('/signup', { replace: true })}>
                    Go to sign up
                </Button>

                <p className="auth-footer" style={{ marginTop: '24px' }}>
                    Already have an account?{' '}
                    <button
                        onClick={() => navigate('/login', { replace: true })}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--sys-color-primary)',
                            fontWeight: 600,
                            cursor: 'pointer',
                            fontSize: 'inherit',
                            padding: 0,
                        }}
                    >
                        Try a different account
                    </button>
                </p>
            </div>
        </div>
    );
}
