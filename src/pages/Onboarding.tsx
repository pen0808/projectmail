import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Shared/Button';
import { Rocket, ArrowRight, CheckCircle2, UserCheck } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export default function Onboarding() {
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [isReturningUser, setIsReturningUser] = useState(false);

    useEffect(() => {
        if (user?.created_at) {
            const createdAt = new Date(user.created_at).getTime();
            const now = new Date().getTime();
            const ageInMinutes = (now - createdAt) / (1000 * 60);

            // If user was created more than 2 minutes ago, treat as returning
            if (ageInMinutes > 2) {
                setIsReturningUser(true);
                const timer = setTimeout(() => {
                    navigate('/app');
                }, 3000);
                return () => clearTimeout(timer);
            }
        }
    }, [user, navigate]);

    if (isReturningUser) {
        return (
            <div className="auth-split-layout">
                <div className="auth-form-side">
                    <div className="auth-form-container" style={{ textAlign: 'center' }}>
                        <div style={{ width: '64px', height: '64px', backgroundColor: 'var(--sys-color-primary-tint)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                            <UserCheck size={32} color="var(--sys-color-primary)" />
                        </div>
                        <h1 className="auth-heading">You already have a MailMint account.</h1>
                        <p className="auth-subheading">Redirecting you to your dashboard...</p>
                        <div style={{ marginTop: '32px' }}>
                            <div className="loading-spinner" style={{ margin: '0 auto' }}></div>
                        </div>
                    </div>
                </div>
                <div className="auth-support-side" style={{ backgroundColor: '#0f0f0f', color: 'white' }}>
                    <div className="support-content">
                        <span className="support-label">Returning Champion</span>
                        <h2 className="support-heading" style={{ color: 'white' }}>Your library and sequences are waiting</h2>
                        <p className="support-text" style={{ color: 'rgba(255,255,255,0.7)' }}>
                            Welcome back to the dashboard. Let's get right back to building high-converting outreach plans.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="auth-split-layout">
            <div className="auth-form-side">
                <div className="auth-form-container" style={{ textAlign: 'center' }}>
                    <div style={{ width: '64px', height: '64px', backgroundColor: 'var(--sys-color-primary-tint)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                        <Rocket size={32} color="var(--sys-color-primary)" />
                    </div>

                    <h1 className="auth-heading">Welcome to MailMint!</h1>
                    <p className="auth-subheading">Your account has been created. Let's get you set up to start generating sequences.</p>

                    <div style={{ textAlign: 'left', marginBottom: '32px' }}>
                        <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                            <CheckCircle2 color="var(--sys-color-primary)" size={20} />
                            <div>
                                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>Analyze your first sequence</h3>
                                <p style={{ fontSize: '14px', color: 'var(--sys-color-text-secondary)' }}>Tell us about your audience and get a full outreach plan.</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <CheckCircle2 color="var(--sys-color-primary)" size={20} />
                            <div>
                                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>Access the library</h3>
                                <p style={{ fontSize: '14px', color: 'var(--sys-color-text-secondary)' }}>Save and manage all your cold email frameworks in one place.</p>
                            </div>
                        </div>
                    </div>

                    <Button
                        size="lg"
                        fullWidth
                        onClick={() => navigate('/app')}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        Go to Dashboard <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                    </Button>
                </div>
            </div>

            <div className="auth-support-side" style={{ backgroundColor: '#0f0f0f', color: 'white' }}>
                <div className="support-content">
                    <span className="support-label">Step into the Deal Zone</span>
                    <h2 className="support-heading" style={{ color: 'white' }}>Close deals faster with structured outreach</h2>
                    <p className="support-text" style={{ color: 'rgba(255,255,255,0.7)' }}>
                        MailMint is designed to help you bypass the blank page and start with a winning framework every single time.
                    </p>
                </div>
            </div>
        </div>
    );
}
