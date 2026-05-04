
import MarketingNavbar from '../components/Layout/MarketingNavbar';
import MarketingFooter from '../components/Layout/MarketingFooter';

export default function Privacy() {
    return (
        <div className="layout-root">
            <MarketingNavbar style={{ position: 'relative' }} />

            <main className="layout-main container" style={{ maxWidth: '800px', paddingTop: 'var(--sys-space-8)' }}>
                <h1 className="text-h1" style={{ marginBottom: 'var(--sys-space-8)' }}>Privacy Policy</h1>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sys-space-6)', color: 'var(--sys-color-text-secondary)', lineHeight: '1.7' }}>
                    <section>
                        <h3 className="text-h3" style={{ color: 'var(--sys-color-text-primary)' }}>Information Gathering</h3>
                        <p>We only collect the essential information required to authenticate you and power the AI sequence generation core. This includes account credentials and the explicit input you supply as prompts to our models.</p>
                    </section>
                    <section>
                        <h3 className="text-h3" style={{ color: 'var(--sys-color-text-primary)' }}>No Email Data Processing</h3>
                        <p>MailMint does not integrate with your inbox and cannot read your personal emails or contact lists.</p>
                    </section>
                    <section>
                        <h3 className="text-h3" style={{ color: 'var(--sys-color-text-primary)' }}>Data Storage</h3>
                        <p>Your generated sequences are stored locally in your browser's IndexedDB / local storage, ensuring maximum privacy and minimal external tracking.</p>
                    </section>
                </div>
            </main>
            <MarketingFooter />
        </div>
    );
}
