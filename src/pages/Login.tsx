import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../services/supabase';
import Button from '../components/Shared/Button';
import { useAuthStore } from '../store/useAuthStore';
import { type ErrorCode, ERROR_MESSAGES } from '../lib/errors';

const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '8px' }}>
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
    </svg>
);

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [touched, setTouched] = useState({ email: false, password: false });

    const { session, initialized } = useAuthStore();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const fromResetPassword = searchParams.get('from') === 'reset-password';
    const fromExistingAccount = searchParams.get('from') === 'existing-account';

    if (!initialized) {
        return (
            <div className="auth-split-layout">
                <div className="auth-form-side">
                    <div className="auth-form-container" style={{ textAlign: 'center' }}>
                        <div className="loading-spinner" style={{ margin: '0 auto' }} />
                    </div>
                </div>
                <div className="auth-support-side" style={{ backgroundColor: '#0f0f0f', color: 'white' }}>
                    <div className="support-content">
                        <span className="support-label">Loading</span>
                        <h2 className="support-heading" style={{ color: 'white' }}>One moment</h2>
                        <p className="support-text" style={{ color: 'rgba(255,255,255,0.7)' }}>
                            Checking your session...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    const skipSessionCheck = fromResetPassword || fromExistingAccount;

    if (session && !skipSessionCheck) {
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
                    <div style={{
                        width: '80px',
                        height: '80px',
                        backgroundColor: 'var(--sys-color-primary-tint)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 24px',
                    }}>
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--sys-color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </div>
                    <h1 className="auth-heading" style={{ fontSize: '28px', marginBottom: '12px' }}>You're already signed in</h1>
                    <p className="auth-subheading" style={{ marginBottom: '32px' }}>
                        Go to the dashboard to continue your work.
                    </p>

                    <Button
                        fullWidth
                        onClick={() => navigate('/app')}
                    >
                        Go to Dashboard
                    </Button>
                </div>
            </div>
        );
    }

    const getEmailError = () => {
        if (!touched.email) return null;
        if (!email) return 'Email address is required.';
        if (!/\S+@\S+\.\S+/.test(email)) return 'Please enter a valid email address.';
        return null;
    };

    const getPasswordError = () => {
        if (!touched.password) return null;
        if (!password) return 'Password is required.';
        return null;
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setTouched({ email: true, password: true });

        if (getEmailError() || getPasswordError()) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
            if (!supabase) {
                throw new Error('Authentication service not available. Please refresh and try again.');
            }

            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                console.error('Login error:', error);
                throw error;
            }

            if (!data?.session) {
                throw new Error('Login failed. Please try again.');
            }

            navigate('/app', { replace: true });
        } catch (err: any) {
            console.error('Login catch:', err);
            let code: ErrorCode = 'AUTH_FAILED';
            const msg = err.message?.toLowerCase() || '';
            if (msg.includes('invalid') || msg.includes('credentials')) {
                code = 'AUTH_INVALID_CREDENTIALS';
            } else if (msg.includes('confirmed')) {
                code = 'AUTH_EMAIL_NOT_CONFIRMED';
            } else if (msg.includes('fetch') || msg.includes('network')) {
                code = 'NETWORK_OFFLINE';
            }
            setError(ERROR_MESSAGES[code]);
        } finally {
            setLoading(false);
        }
    };

    const handleSocialAuth = async (provider: 'google') => {
        if (!supabase) {
            setError('Authentication service not available. Please refresh and try again.');
            return;
        }

        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider,
                options: {
                    redirectTo: `${window.location.origin}/auth/login-callback`
                }
            });
            if (error) throw error;
        } catch (err: any) {
            let code: ErrorCode = 'AUTH_FAILED';
            const msg = err?.message?.toLowerCase() || '';
            if (msg.includes('fetch') || msg.includes('network')) {
                code = 'NETWORK_OFFLINE';
            }
            setError(ERROR_MESSAGES[code]);
        }
    };

    return (
        <>
            <div className="auth-split-layout login-page">
                {/* Form Side */}
                <div className="auth-form-side">
                    <div className="auth-form-container">
                        <div className="auth-header">
                            <h1 className="auth-heading">Welcome back</h1>
                            <p className="auth-subheading">Log in to your MailMint account to continue.</p>
                        </div>

                        <div className="social-auth-group">
                            <button type="button" onClick={() => handleSocialAuth('google')} className="social-btn">
                                <GoogleIcon />
                                Continue with Google
                            </button>
                        </div>

                        <div className="auth-divider">OR</div>

                        <form onSubmit={handleLogin} noValidate>
                            <div className="form-group">
                                <label className="form-label" htmlFor="email">Email address</label>
                                <input
                                    id="email"
                                    type="email"
                                    className="form-input"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
                                    placeholder="Enter your email address"
                                    required
                                />
                                {getEmailError() && <div className="form-error">{getEmailError()}</div>}
                            </div>

                            <div className="form-group">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <label className="form-label" htmlFor="password">Password</label>
                                    <Link to="/forgot-password" style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--sys-color-primary)', textDecoration: 'none', fontWeight: 500 }}>
                                        Forgot password?
                                    </Link>
                                </div>
                                <div className="password-input-wrapper">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        className="form-input"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        onBlur={() => setTouched(prev => ({ ...prev, password: true }))}
                                        placeholder="Enter your password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle-btn"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                                {getPasswordError() && <div className="form-error">{getPasswordError()}</div>}
                            </div>

                            {error && <div className="form-error auth-error" style={{ marginBottom: '16px' }}>{error}</div>}

                            <Button
                                type="submit"
                                className="auth-button"
                                isLoading={loading}
                                disabled={loading}
                                fullWidth
                            >
                                Sign in
                            </Button>
                        </form>

                        <p className="auth-footer">
                            Don't have an account? <Link to="/signup">Create one</Link>
                        </p>
                    </div>
                </div>

                {/* Support Side */}
                <div className="auth-support-side" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', overflow: 'hidden', position: 'relative', paddingTop: '48px' }}>
                    <img
                        src="/resized-logo-icon.svg"
                        alt=""
                        className="login-support-side"
                        style={{ position: 'absolute', width: '95%', height: 'auto', objectFit: 'cover', opacity: 1.0, right: 0 }}
                    />
                    <img
                        src="/Login-Illustration.png"
                        alt="MailMint illustration"
                        className="login-support-side"
                        style={{ width: '520px', height: 'auto', position: 'relative', zIndex: 2 }}
                    />
                    <div className="login-support-side" style={{ marginTop: '4px', textAlign: 'center', position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <h2 style={{ fontFamily: '"Bricolage Grotesque", sans-serif', fontWeight: 700, fontSize: '26px', color: '#065E57', marginBottom: '8px', textAlign: 'center' }}>
                            Unlock your deal-making potential
                        </h2>
                        <p style={{ fontSize: '14px', color: '#212529', lineHeight: 1.6, maxWidth: '300px', textAlign: 'center' }}>
                            Sign in to access your saved outreach frameworks and keep your pipeline moving forward.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
