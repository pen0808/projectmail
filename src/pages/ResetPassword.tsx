import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/Shared/Button';
import { supabase } from '../services/supabase';
import { useAuthStore } from '../store/useAuthStore';
import { Eye, EyeOff } from 'lucide-react';
import { type ErrorCode, ERROR_MESSAGES } from '../lib/errors';

export default function ResetPassword() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const { forceClearSession } = useAuthStore();

    const handleGoToLogin = async () => {
        await supabase.auth.signOut({ scope: 'global' });
        forceClearSession();
        navigate('/login?from=reset-password');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters.');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const { error } = await supabase.auth.updateUser({
                password: password
            });
            if (error) throw error;
            setIsSuccess(true);
        } catch (err: any) {
            let code: ErrorCode = 'AUTH_FAILED';
            const msg = err?.message?.toLowerCase() || '';
            if (msg.includes('fetch') || msg.includes('network')) {
                code = 'NETWORK_OFFLINE';
            }
            setError(ERROR_MESSAGES[code]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#ffffff',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '60px 24px 24px',
            position: 'relative',
        }}>
            <style>{`
                .back-link {
                    color: #006B62;
                }
                .back-link:hover {
                    color: #0DB5A7;
                }
            `}</style>
            <Link
                to="/login"
                className="back-link"
                style={{
                    position: 'absolute',
                    top: '24px',
                    left: '24px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '14px',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                }}
            >
                ← Back to login
            </Link>

            <div style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
                <img
                    src="/reset-password.png"
                    alt=""
                    style={{ width: '240px', height: 'auto', margin: '0 auto 24px', display: 'block' }}
                />
                {isSuccess ? (
                    <div>
                        <div style={{ width: '64px', height: '64px', backgroundColor: '#ECFDF5', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                        <h1 style={{
                            fontFamily: '"Bricolage Grotesque", sans-serif',
                            fontWeight: 700,
                            fontSize: '28px',
                            color: '#212529',
                            marginBottom: '8px',
                        }}>
                            Password updated
                        </h1>
                        <p style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '14px',
                            color: '#6C757D',
                            lineHeight: 1.6,
                            marginBottom: '32px',
                        }}>
                            Your password has been changed successfully. Please sign in with your new password.
                        </p>
                        <button
                            onClick={handleGoToLogin}
                            style={{
                                width: '100%',
                                height: '44px',
                                backgroundColor: '#0DB5A7',
                                color: '#ffffff',
                                fontSize: '14px',
                                fontWeight: 500,
                                borderRadius: '8px',
                                border: 'none',
                                padding: '12px',
                                cursor: 'pointer',
                            }}
                        >
                            Go to login
                        </button>
                    </div>
                ) : (
                    <>
                        <h1 style={{
                            fontFamily: '"Bricolage Grotesque", sans-serif',
                            fontWeight: 700,
                            fontSize: '28px',
                            color: '#212529',
                            marginBottom: '8px',
                        }}>
                            Create a new password
                        </h1>
                        <p style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '14px',
                            color: '#6C757D',
                            lineHeight: 1.6,
                            marginBottom: '20px',
                        }}>
                            Enter your new password below.
                        </p>

                        <form onSubmit={handleSubmit} noValidate style={{ textAlign: 'left' }}>
                            <div style={{ marginBottom: '16px' }}>
                                <label
                                    htmlFor="password"
                                    style={{
                                        display: 'block',
                                        fontSize: '12px',
                                        color: '#6C757D',
                                        marginBottom: '6px',
                                    }}
                                >
                                    New password
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        className="form-input"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your new password"
                                        required
                                        style={{ paddingRight: '44px' }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{
                                            position: 'absolute',
                                            right: '12px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            color: '#6C757D',
                                            display: 'flex',
                                            alignItems: 'center',
                                        }}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div style={{ marginBottom: '16px' }}>
                                <label
                                    htmlFor="confirmPassword"
                                    style={{
                                        display: 'block',
                                        fontSize: '12px',
                                        color: '#6C757D',
                                        marginBottom: '6px',
                                    }}
                                >
                                    Confirm password
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        className="form-input"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Re-enter your new password"
                                        required
                                        style={{ paddingRight: '44px' }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        style={{
                                            position: 'absolute',
                                            right: '12px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            color: '#6C757D',
                                            display: 'flex',
                                            alignItems: 'center',
                                        }}
                                    >
                                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div style={{
                                    fontSize: '13px',
                                    color: '#DC2626',
                                    marginBottom: '16px',
                                }}>
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading || !password || !confirmPassword}
                                style={{
                                    width: '100%',
                                    height: '44px',
                                    backgroundColor: '#0DB5A7',
                                    color: '#ffffff',
                                    fontSize: '14px',
                                    fontWeight: 500,
                                    borderRadius: '8px',
                                    border: 'none',
                                    padding: '12px',
                                    cursor: loading || !password || !confirmPassword ? 'not-allowed' : 'pointer',
                                    opacity: loading || !password || !confirmPassword ? 0.6 : 1,
                                    marginTop: '8px',
                                }}
                            >
                                Update password
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
