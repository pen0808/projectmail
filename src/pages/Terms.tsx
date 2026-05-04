
import MarketingNavbar from '../components/Layout/MarketingNavbar';
import MarketingFooter from '../components/Layout/MarketingFooter';

export default function Terms() {
    return (
        <div className="layout-root">
            <MarketingNavbar style={{ position: 'relative' }} />

            <main className="layout-main container" style={{ maxWidth: '800px', paddingTop: 'var(--sys-space-8)' }}>
                <h1 className="text-h1" style={{ marginBottom: 'var(--sys-space-8)' }}>Terms of Service</h1>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sys-space-6)', color: 'var(--sys-color-text-secondary)', lineHeight: '1.7' }}>
                    <section>
                        <h3 className="text-h3" style={{ color: 'var(--sys-color-text-primary)' }}>1. Acceptance of Terms</h3>
                        <p>By using MailMint, you entirely agree to these Terms of Service. If you disagree, do not use the application.</p>
                    </section>
                    <section>
                        <h3 className="text-h3" style={{ color: 'var(--sys-color-text-primary)' }}>2. Tool Usage</h3>
                        <p>MailMint is exclusively an AI creation and editing suite. It does not send, manage, or authenticate emails. You are fully responsible for how you utilize and distribute the content generated through this application, including compliance with all applicable anti-spam laws (like CAN-SPAM or GDPR).</p>
                    </section>
                    <section>
                        <h3 className="text-h3" style={{ color: 'var(--sys-color-text-primary)' }}>3. Generated Content</h3>
                        <p>Users maintain all rights to the final content they generate via MailMint. We do not claim ownership, nor perform copyright enforcement over the produced sequences.</p>
                    </section>
                </div>
            </main>
            <MarketingFooter />
        </div>
    );
}
