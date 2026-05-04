import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/Shared/Button';
import { supabase } from '../services/supabase';
import { type ErrorCode, ERROR_MESSAGES } from '../lib/errors';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/reset-password`,
            });
            if (error) throw error;
            setIsSubmitted(true);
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
                {isSubmitted ? (
                    <div>
                        <img
                            src="/reset-password-screen.png"
                            alt=""
                            style={{ width: '240px', height: 'auto', margin: '0 auto 24px', display: 'block' }}
                        />
                        <h1 style={{
                            fontFamily: '"Bricolage Grotesque", sans-serif',
                            fontWeight: 700,
                            fontSize: '28px',
                            color: '#212529',
                            marginBottom: '8px',
                        }}>
                            Check your email
                        </h1>
                        <p style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '14px',
                            color: '#6C757D',
                            lineHeight: 1.6,
                            marginBottom: '16px',
                        }}>
                            If an account exists for this email, we've sent a password reset link.
                        </p>
                        <p style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '14px',
                            color: '#6C757D',
                            marginBottom: '32px',
                        }}>
                            Check your spam folder if you don't see it.
                        </p>
                        <Link to="/login" style={{ textDecoration: 'none' }}>
                            <Button fullWidth>Back to Login</Button>
                        </Link>
                    </div>
                ) : (
                    <>
                        <img
                            src="/reset-password-screen.png"
                            alt=""
                            style={{ width: '240px', height: 'auto', margin: '0 auto 24px', display: 'block' }}
                        />

                        <h1 style={{
                            fontFamily: '"Bricolage Grotesque", sans-serif',
                            fontWeight: 700,
                            fontSize: '28px',
                            color: '#212529',
                            marginBottom: '8px',
                        }}>
                            Reset your password
                        </h1>
                        <p style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '14px',
                            color: '#6C757D',
                            lineHeight: 1.6,
                            marginBottom: '20px',
                        }}>
                            Enter your email address and we'll send you a link to reset your password.
                        </p>

                        <form onSubmit={handleSubmit} noValidate style={{ textAlign: 'left' }}>
                            <div style={{ marginBottom: '20px' }}>
                                <label
                                    htmlFor="email"
                                    style={{
                                        display: 'block',
                                        fontSize: '12px',
                                        color: '#6C757D',
                                        marginBottom: '6px',
                                    }}
                                >
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    className="form-input"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    required
                                />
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
                                disabled={loading || !email}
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
                                    cursor: loading || !email ? 'not-allowed' : 'pointer',
                                    opacity: loading || !email ? 0.6 : 1,
                                    marginTop: '16px',
                                }}
                            >
                                Send reset link
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
