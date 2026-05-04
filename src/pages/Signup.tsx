import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../services/supabase';
import Button from '../components/Shared/Button';
import { useAuthStore } from '../store/useAuthStore';
import { Mail } from 'lucide-react';
import { type ErrorCode, ERROR_MESSAGES } from '../lib/errors';

const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '8px' }}>
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
    </svg>
);

export default function Signup() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [touched, setTouched] = useState({ email: false, password: false, terms: false });
    const [isEmailSent, setIsEmailSent] = useState(false);

    const { session, initialized } = useAuthStore();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const fromSocialSignup = searchParams.get('from') === 'social-signup';

    // Loading state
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
                            Setting things up...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    const skipSessionCheck = fromSocialSignup;

    // ── Already logged in ─────────────────────────────────────────────────────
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

    // ── Email confirmation sent ───────────────────────────────────────────────
    if (isEmailSent) {
        return (
            <div className="auth-split-layout">
                <div className="auth-form-side">
                    <div className="auth-form-container" style={{ textAlign: 'center' }}>
                        <div style={{
                            width: '64px', height: '64px',
                            backgroundColor: 'var(--sys-color-primary-tint)',
                            borderRadius: '16px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 24px',
                        }}>
                            <Mail size={32} color="var(--sys-color-primary)" />
                        </div>
                        <h1 className="auth-heading">Check your email</h1>
                        <p className="auth-subheading" style={{ marginBottom: '24px' }}>
                            We've sent a confirmation link to <strong>{email}</strong>. Please verify your account to continue.
                        </p>
                        <p style={{ fontSize: '14px', color: 'var(--sys-color-text-secondary)', marginBottom: '32px' }}>
                            Didn't get the email? Check your spam folder or{' '}
                            <button
                                onClick={() => setIsEmailSent(false)}
                                style={{ background: 'none', border: 'none', color: 'var(--sys-color-primary)', fontWeight: 600, cursor: 'pointer', padding: 0 }}
                            >
                                try again
                            </button>.
                        </p>
                        <Button variant="ghost" fullWidth onClick={() => setIsEmailSent(false)}>
                            Back to Signup
                        </Button>
                    </div>
                </div>
                <div className="auth-support-side" style={{ backgroundColor: '#0f0f0f', color: 'white' }}>
                    <div className="support-content">
                        <span className="support-label">Verification Sent</span>
                        <h2 className="support-heading" style={{ color: 'white' }}>One last step</h2>
                        <p className="support-text" style={{ color: 'rgba(255,255,255,0.7)' }}>
                            Confirming your email helps us keep your account secure and ensures you receive your generated outreach sequences.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // ── Helpers ───────────────────────────────────────────────────────────────
    const hasMinLength = password.length >= 8;
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const allRulesMet = hasMinLength && hasNumber && hasSpecialChar;

    const getNextRequirement = () => {
        if (!password) return null;
        if (!hasMinLength) return 'Use at least 8 characters.';
        if (!hasNumber) return 'Add at least 1 number.';
        if (!hasSpecialChar) return 'Add at least 1 special character.';
        return 'Strong password';
    };

    const getPasswordStrength = () => {
        if (password.length === 0) return { label: '', color: 'transparent', width: '0%' };
        if (!hasMinLength) return { label: 'Weak password', color: '#EF4444', width: '33%' };
        if (!allRulesMet) return { label: 'Good password', color: '#F59E0B', width: '66%' };
        return { label: 'Strong password', color: '#22C55E', width: '100%' };
    };

    const nextRequirement = getNextRequirement();
    const strength = getPasswordStrength();

    const getEmailError = () => {
        if (!touched.email) return null;
        if (!email) return 'Email address is required.';
        if (!/\S+@\S+\.\S+/.test(email)) return 'Please enter a valid email address.';
        return null;
    };

    const getPasswordError = () => {
        if (!touched.password) return null;
        if (!password) return 'Password is required.';
        if (password.length < 8) return 'Password must be at least 8 characters.';
        return null;
    };

    const getTermsError = () => {
        if (!touched.terms) return null;
        if (!agreedToTerms) return 'Please agree to the Terms of Service and Privacy Policy.';
        return null;
    };

    // ── Handlers ──────────────────────────────────────────────────────────────
    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setTouched({ email: true, password: true, terms: true });

        if (getEmailError() || getPasswordError() || getTermsError() || !allRulesMet) {
            return;
        }

        setLoading(true);
        setError(null);

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
        if (!passwordRegex.test(password)) {
            setError("Password should contain at least 8 characters, one uppercase, one lowercase, one number, and one special character.");
            setLoading(false);
            return;
        }

        try {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: `${window.location.origin}/onboarding`,
                },
            });

            if (error) {
                if (error.message.includes('User already registered')) {
                    throw new Error('An account with this email already exists. Try logging in instead.');
                }
                throw error;
            }

            // Show the "Check your email" confirmation view
            setIsEmailSent(true);
        } catch (err: any) {
            let code: ErrorCode = 'AUTH_FAILED';
            const msg = err.message?.toLowerCase() || '';
            if (msg.includes('already registered')) {
                // If it's a known non-standard mapped error, we can just throw standard custom message, but wait, if it's already registered, it's essentially an unknown error type here so we can default to AUTH_FAILED and override the text.
                setError('An account with this email already exists. Try logging in instead.');
                setLoading(false);
                return;
            } else if (msg.includes('fetch') || msg.includes('network')) {
                code = 'NETWORK_OFFLINE';
            }
            setError(ERROR_MESSAGES[code]);
        } finally {
            setLoading(false);
        }
    };

    const handleSocialAuth = async (provider: 'google') => {
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider,
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`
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

    // ── Main signup form ──────────────────────────────────────────────────────
    return (
        <>
            <div className="auth-split-layout signup-page">
                {/* Form Side */}
                <div className="auth-form-side">
                    <div className="auth-form-container">
                        <div className="auth-header">
                            <h1 className="auth-heading">Create your MailMint account</h1>
                            <p className="auth-subheading">Start generating structured cold email sequences in minutes.</p>
                        </div>

                        <div className="social-auth-group">
                            <button type="button" onClick={() => handleSocialAuth('google')} className="social-btn">
                                <GoogleIcon />
                                Continue with Google
                            </button>
                        </div>

                        <div className="auth-divider">OR</div>

                        <form onSubmit={handleSignup} noValidate>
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

                            <div className="form-group" style={{ marginBottom: password.length > 0 ? 'var(--sys-space-2)' : 'var(--sys-space-4)' }}>
                                <label className="form-label" htmlFor="password">Password</label>
                                <div className="password-input-wrapper">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        className="form-input"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        onFocus={() => setTouched(prev => ({ ...prev, password: true }))}
                                        onBlur={() => setTouched(prev => ({ ...prev, password: true }))}
                                        placeholder="Create a password"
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

                                {password.length > 0 && (
                                    <div className="password-guidance-container" style={{ padding: 'var(--sys-space-3)' }}>
                                        <div className="password-strength-container" style={{ marginTop: 0 }}>
                                            <div className="strength-meter">
                                                <div
                                                    className="strength-bar"
                                                    style={{ width: strength.width, backgroundColor: strength.color }}
                                                />
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                                                <span style={{ fontSize: '13px', color: allRulesMet ? '#22C55E' : 'var(--sys-color-text-secondary)', fontWeight: 500 }}>
                                                    {nextRequirement}
                                                </span>
                                                <span className="strength-label" style={{ color: strength.color, fontSize: '10px' }}>
                                                    {strength.label}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {touched.password && !password && <div className="form-error">Password is required.</div>}
                            </div>

                            <div className="terms-checkbox-container">
                                <input
                                    type="checkbox"
                                    id="terms"
                                    className="terms-checkbox"
                                    checked={agreedToTerms}
                                    onChange={(e) => {
                                        setAgreedToTerms(e.target.checked);
                                        setTouched(prev => ({ ...prev, terms: true }));
                                    }}
                                />
                                <label htmlFor="terms" className="terms-text">
                                    I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>.
                                </label>
                            </div>
                            {getTermsError() && <div className="form-error" style={{ marginTop: '-16px', marginBottom: '16px' }}>{getTermsError()}</div>}

                            {error && <div className="form-error auth-error" style={{ marginBottom: '16px' }}>{error}</div>}

                            <Button
                                type="submit"
                                className="auth-button"
                                isLoading={loading}
                                disabled={loading}
                                fullWidth
                            >
                                {loading ? 'Creating account...' : 'Create account'}
                            </Button>
                        </form>

                        <p className="auth-footer">
                            Already have an account? <Link to="/login">Log in</Link>
                        </p>
                    </div>
                </div>

                {/* Support Side */}
                <div className="auth-support-side" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', overflow: 'hidden', position: 'relative', paddingTop: '48px' }}>
                    <img
                        src="/resized-logo-icon.svg"
                        alt=""
                        className="signup-support-side"
                        style={{ position: 'absolute', width: '95%', height: 'auto', objectFit: 'cover', opacity: 1.0, right: 0 }}
                    />
                    <img
                        src="/Signup-Illustration.png"
                        alt="MailMint illustration"
                        className="signup-support-side"
                        style={{ width: '480px', height: 'auto', position: 'relative', zIndex: 2 }}
                    />
                    <div className="signup-support-side" style={{ marginTop: '32px', textAlign: 'center', position: 'relative', zIndex: 2 }}>
                        <h2 style={{ fontFamily: '"Bricolage Grotesque", sans-serif', fontWeight: 700, fontSize: '26px', color: '#065E57', marginBottom: '24px' }}>
                            Write better cold emails faster
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#0DB5A7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                                </div>
                                <span style={{ fontSize: '14px', color: '#212529' }}>Generate a 4-email sequence</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#0DB5A7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                                </div>
                                <span style={{ fontSize: '14px', color: '#212529' }}>Edit and refine instantly</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#0DB5A7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                                </div>
                                <span style={{ fontSize: '14px', color: '#212529' }}>Copy and use with your preferred email tool</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
