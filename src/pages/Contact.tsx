import { MessageSquare, Briefcase, MapPin, Shield } from 'lucide-react';
import MarketingNavbar from '../components/Layout/MarketingNavbar';
import MarketingFooter from '../components/Layout/MarketingFooter';

export default function Contact() {
    return (
        <div className="layout-root">
            <MarketingNavbar style={{ position: 'relative' }} />

            <main className="layout-main" style={{ paddingTop: '80px', paddingBottom: '120px' }}>
                <div className="container" style={{ maxWidth: '1000px' }}>

                    {/* Hero Section */}
                    <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                        <div style={{ color: 'var(--sys-color-primary)', fontWeight: 'bold', letterSpacing: '1.5px', textTransform: 'uppercase', fontSize: 'var(--sys-type-caption-font-size)', marginBottom: '16px' }}>CONTACT</div>
                        <h1 className="text-h1" style={{ marginBottom: '16px' }}>Get in touch with us</h1>
                        <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>Have a question or need help? Our team is ready to assist you.</p>
                    </div>

                    {/* Contact Cards Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }} className="contact-grid">

                        {/* Support Card */}
                        <div style={{ backgroundColor: 'var(--sys-color-bg-card)', border: '1px solid var(--sys-color-border-default)', borderRadius: 'var(--sys-radius-xl)', padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', transition: 'box-shadow 0.2s', cursor: 'default' }} className="contact-card">
                            <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--sys-color-primary-tint)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <MessageSquare size={24} color="var(--sys-color-primary)" />
                            </div>
                            <div>
                                <h3 className="text-h3" style={{ marginBottom: '8px' }}>Customer Support</h3>
                                <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6 }}>Need help with MailMint? We're here to help you build your best sequences.</p>
                            </div>
                            <a href="mailto:support@mailmint.ai" style={{ fontWeight: 600, fontSize: '18px', marginTop: 'auto' }}>support@mailmint.ai</a>
                        </div>

                        {/* Sales Card */}
                        <div style={{ backgroundColor: 'var(--sys-color-bg-card)', border: '1px solid var(--sys-color-border-default)', borderRadius: 'var(--sys-radius-xl)', padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', transition: 'box-shadow 0.2s', cursor: 'default' }} className="contact-card">
                            <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--sys-color-primary-tint)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Briefcase size={24} color="var(--sys-color-primary)" />
                            </div>
                            <div>
                                <h3 className="text-h3" style={{ marginBottom: '8px' }}>Sales Inquiries</h3>
                                <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6 }}>Want to roll out MailMint to your entire agency or sales floor? Let's talk scale.</p>
                            </div>
                            <a href="mailto:sales@mailmint.ai" style={{ fontWeight: 600, fontSize: '18px', marginTop: 'auto' }}>sales@mailmint.ai</a>
                        </div>

                        {/* Privacy & Legal */}
                        <div style={{ backgroundColor: 'var(--sys-color-bg-card)', border: '1px solid var(--sys-color-border-default)', borderRadius: 'var(--sys-radius-xl)', padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', transition: 'box-shadow 0.2s', cursor: 'default' }} className="contact-card">
                            <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--sys-color-primary-tint)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Shield size={24} color="var(--sys-color-primary)" />
                            </div>
                            <div>
                                <h3 className="text-h3" style={{ marginBottom: '8px' }}>Privacy & Security</h3>
                                <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6 }}>Have questions about how we handle your generated sequence data?</p>
                            </div>
                            <a href="mailto:privacy@mailmint.ai" style={{ fontWeight: 600, fontSize: '18px', marginTop: 'auto' }}>privacy@mailmint.ai</a>
                        </div>

                        {/* Office Location */}
                        <div style={{ backgroundColor: 'var(--sys-color-bg-card)', border: '1px solid var(--sys-color-border-default)', borderRadius: 'var(--sys-radius-xl)', padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', transition: 'box-shadow 0.2s', cursor: 'default' }} className="contact-card">
                            <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--sys-color-primary-tint)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <MapPin size={24} color="var(--sys-color-primary)" />
                            </div>
                            <div>
                                <h3 className="text-h3" style={{ marginBottom: '8px' }}>Global Headquarters</h3>
                                <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6 }}>We are a globally distributed company building the future of sales orchestration.</p>
                            </div>
                            <span style={{ fontWeight: 600, fontSize: '18px', marginTop: 'auto', display: 'block', color: 'var(--sys-color-text-primary)' }}>Abuja, NG</span>
                        </div>
                    </div>
                </div>
            </main>
            <MarketingFooter />
            <style>{`
                .contact-card:hover {
                    box-shadow: 0 12px 32px rgba(0,0,0,0.05);
                }
                @media (max-width: 768px) {
                    .contact-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
}
