import { Link } from 'react-router-dom';
import { Target, Shield, Copy, Wand2 } from 'lucide-react';
import Button from '../components/Shared/Button';
import MarketingNavbar from '../components/Layout/MarketingNavbar';
import MarketingFooter from '../components/Layout/MarketingFooter';

export default function WhyMailmint() {
    return (
        <div className="layout-root">
            <MarketingNavbar style={{ position: 'relative' }} />

            <main className="layout-main container" style={{ paddingTop: '80px', paddingBottom: '100px' }}>
                <div className="section-header" style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '700px' }}>
                    <h1 className="text-h1" style={{ marginBottom: '24px' }}>Built For The Modern Inbox</h1>
                    <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)' }}>
                        Templates are dead. Prospects delete generic "bumping this" follow-ups before reading them. Here's how the MailMint engine fixes that.
                    </p>
                </div>

                <div className="benefits-grid" style={{ marginBottom: '100px' }}>
                    <div className="benefit-card">
                        <Shield className="benefit-icon" size={40} style={{ color: 'var(--sys-color-danger)' }} />
                        <h3 className="text-h3" style={{ marginBottom: '16px' }}>Strict Anti-Generic Filter</h3>
                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6 }}>We actively forbid AI models from using filler phrases like "hope you're well", "just checking in", or "following up". Every line generated is structurally purposeful to the pitch.</p>
                    </div>
                    <div className="benefit-card">
                        <Target className="benefit-icon" size={40} style={{ color: 'var(--sys-color-primary)' }} />
                        <h3 className="text-h3" style={{ marginBottom: '16px' }}>Sequential Angles</h3>
                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6 }}>A true sequence doesn't repeat itself. MailMint guarantees rotation. Email 1 targets Pain. Email 2 frames ROI. Email 3 drives curiosity. Your prospects get a new perspective each time.</p>
                    </div>
                    <div className="benefit-card">
                        <Copy className="benefit-icon" size={40} style={{ color: 'var(--sys-color-warning)' }} />
                        <h3 className="text-h3" style={{ marginBottom: '16px' }}>Constraint Guardrails</h3>
                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6 }}>Long emails fail. Our generation framework restricts outputs strictly to 50–120 words and limits CTAs to exactly one per email. The result? Crisp, readable mobile-friendly copy.</p>
                    </div>
                </div>

                <div style={{ backgroundColor: 'var(--sys-color-bg-surface)', padding: '64px', borderRadius: 'var(--sys-radius-xl)', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                    <Wand2 size={48} style={{ color: 'var(--sys-color-primary)', margin: '0 auto 24px' }} />
                    <h2 className="text-h2" style={{ marginBottom: '24px' }}>Ready to escape template hell?</h2>
                    <p style={{ color: 'var(--sys-color-text-secondary)', marginBottom: '32px', fontSize: '18px' }}>Join the dealmakers building dynamic Outreach sequences in under 60 seconds.</p>
                    <Link to="/signup">
                        <Button variant="primary" size="lg">Start Building Free</Button>
                    </Link>
                </div>
            </main>

            <MarketingFooter />
        </div>
    );
}
