import { Link } from 'react-router-dom';
import { CheckCircle2, Sparkles, Rocket, PhoneCall, Lightbulb } from 'lucide-react';
import MarketingNavbar from '../components/Layout/MarketingNavbar';
import MarketingFooter from '../components/Layout/MarketingFooter';

const PricingCard = ({ 
    name, 
    price, 
    description, 
    features, 
    ctaText, 
    ctaIcon: CtaIcon,
    isPopular = false
}) => {
    return (
        <div style={{ 
            backgroundColor: 'var(--sys-color-bg-card)', 
            borderRadius: '40px', 
            padding: 'var(--sys-space-10) var(--sys-space-8)',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            border: isPopular ? 'none' : '1px solid var(--sys-color-border-default)',
            boxShadow: isPopular 
                ? '0 30px 60px -12px rgba(13, 181, 167, 0.15), 0 18px 36px -18px rgba(0, 0, 0, 0.2)' 
                : '0 4px 20px rgba(0,0,0,0.03)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            height: '100%',
            cursor: 'default'
        }}
        onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px)';
            if (!isPopular) e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.06)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            if (!isPopular) e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.03)';
        }}
        >
            {isPopular && (
                <div style={{ 
                    position: 'absolute', 
                    top: '24px', 
                    right: '24px', 
                    backgroundColor: 'var(--sys-color-primary)', 
                    color: 'white', 
                    padding: '6px 14px', 
                    borderRadius: '20px', 
                    fontSize: '11px', 
                    fontWeight: 'bold', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '4px',
                    boxShadow: '0 4px 12px rgba(13, 181, 167, 0.4)',
                    zIndex: 2,
                    fontFamily: 'var(--sys-font-body)'
                }}>
                    🔥 MOST POPULAR
                </div>
            )}

            <div style={{ marginBottom: 'auto' }}>
                <h3 style={{ 
                    fontFamily: 'var(--sys-font-display)',
                    fontSize: '32px', 
                    fontWeight: 800, 
                    color: isPopular ? 'var(--sys-color-primary)' : 'var(--sys-color-text-primary)',
                    marginBottom: '16px',
                    letterSpacing: '-1px'
                }}>{name}</h3>
                
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'var(--sys-font-display)', fontSize: '48px', fontWeight: 800, letterSpacing: '-2px' }}>${price}</span>
                    <span style={{ fontSize: '16px', color: 'var(--sys-color-text-secondary)', fontWeight: 500 }}>/mo</span>
                </div>
                
                <p style={{ 
                    color: 'var(--sys-color-text-secondary)', 
                    fontSize: '15px',
                    lineHeight: '1.5',
                    marginBottom: '32px', 
                    minHeight: '48px',
                    paddingRight: '20px'
                }}>{description}</p>
                
                <div style={{ width: '100%', height: '1px', background: 'var(--sys-color-border-default)', opacity: 0.5, marginBottom: '32px' }} />

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {features.map((feature, idx) => (
                        <li key={idx} style={{ 
                            display: 'flex', 
                            gap: '12px', 
                            alignItems: 'center', 
                            fontSize: '15px', 
                            fontWeight: 500,
                            color: feature.dimmed ? 'var(--sys-color-text-muted)' : 'var(--sys-color-text-primary)',
                            opacity: feature.dimmed ? 0.6 : 1
                        }}>
                            <CheckCircle2 
                                size={20} 
                                color={feature.dimmed ? "var(--sys-color-neutral-300)" : "var(--sys-color-primary)"} 
                                strokeWidth={2.5}
                            /> 
                            {feature.text}
                        </li>
                    ))}
                </ul>
            </div>

            <div style={{ marginTop: '48px' }}>
                <Link to="/signup">
                    <button style={{ 
                        width: '100%', 
                        padding: '16px 24px', 
                        borderRadius: 'var(--sys-radius-full)', 
                        fontSize: '16px', 
                        fontWeight: 700, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        gap: '8px',
                        transition: 'all 0.2s ease',
                        border: isPopular ? 'none' : '1px solid var(--sys-color-primary-tint)',
                        backgroundColor: isPopular ? 'var(--sys-color-primary-text)' : 'var(--sys-color-primary-tint)',
                        color: isPopular ? 'white' : 'var(--sys-color-primary)',
                        cursor: 'pointer',
                        fontFamily: 'var(--sys-font-body)'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.filter = 'brightness(1.1)';
                        e.currentTarget.style.transform = 'scale(1.02)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.filter = 'brightness(1)';
                        e.currentTarget.style.transform = 'scale(1)';
                    }}
                    >
                        {CtaIcon && <CtaIcon size={18} />}
                        {ctaText}
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default function Pricing() {
    return (
        <div className="layout-root" style={{ backgroundColor: 'var(--sys-color-bg-page)' }}>
            <MarketingNavbar style={{ position: 'relative' }} />

            <main className="layout-main" style={{ paddingTop: '128px', paddingBottom: '72px' }}>
                <div className="container">
                    <div className="section-header" style={{ textAlign: 'center', marginBottom: '80px' }}>
                        <div style={{ 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '8px', 
                            backgroundColor: 'var(--sys-color-primary-tint)', 
                            color: 'var(--sys-color-primary)', 
                            padding: '6px 16px', 
                            borderRadius: '20px', 
                            fontSize: '13px', 
                            fontWeight: 600,
                            marginBottom: '24px',
                            fontFamily: 'var(--sys-font-body)'
                        }}>
                            <span>🧠 AI-powered outreach · pay for value</span>
                        </div>
                        <h1 className="text-display" style={{ 
                            fontSize: '64px',
                            fontWeight: 800,
                            letterSpacing: '-3px',
                            marginBottom: '16px',
                            color: 'var(--sys-color-text-primary)',
                            fontFamily: 'var(--sys-font-display)'
                        }}>Simple, affordable pricing</h1>
                        <p className="text-body-lg" style={{ 
                            color: 'var(--sys-color-text-secondary)',
                            maxWidth: '600px',
                            margin: '0 auto',
                            fontSize: '18px'
                        }}>Stop paying for generic copy. Choose a plan that scales with your outreach.</p>
                    </div>

                    <div className="pricing-grid" style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(3, 1fr)', 
                        gap: '32px', 
                        maxWidth: '1200px', 
                        margin: '0 auto' 
                    }}>
                        
                        {/* Starter Plan */}
                        <PricingCard 
                            name="Starter"
                            price="0"
                            description="Perfect for testing the waters and sending your first campaigns."
                            features={[
                                { text: "10 Sequences a month" },
                                { text: "Basic Value Angle" },
                                { text: "Local Browser Storage" },
                                { text: "Email health tips", dimmed: true }
                            ]}
                            ctaText="Get Started Free →"
                            ctaIcon={Sparkles}
                        />

                        {/* Pro Plan */}
                        <PricingCard 
                            name="Pro"
                            price="9"
                            description="For active founders and sales reps scaling their outreach."
                            isPopular={true}
                            features={[
                                { text: "Unlimited generated sequences" },
                                { text: "All advanced angles (Pain, Reframe, ROI)" },
                                { text: "Cloud library sync" },
                                { text: "Custom tone control" },
                                { text: "A/B testing & analytics" }
                            ]}
                            ctaText="Start Pro Trial →"
                            ctaIcon={Rocket}
                        />

                        {/* Agency Plan */}
                        <PricingCard 
                            name="Agency"
                            price="24"
                            description="Built for lead-gen agencies and larger sales teams."
                            features={[
                                { text: "Everything in Pro" },
                                { text: "Multiple sub-workspaces" },
                                { text: "Shared team templates" },
                                { text: "Priority support (Slack + Email)" },
                                { text: "Dedicated account manager" }
                            ]}
                            ctaText="Contact Sales →"
                            ctaIcon={PhoneCall}
                        />

                    </div>

                    <div style={{ textAlign: 'center', marginTop: '64px' }}>
                        <div style={{ 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '8px', 
                            backgroundColor: 'white', 
                            color: 'var(--sys-color-text-primary)', 
                            padding: '8px 20px', 
                            border: '1px solid var(--sys-color-border-default)',
                            borderRadius: '30px', 
                            fontSize: '14px', 
                            fontWeight: 500,
                            boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
                        }}>
                            <Lightbulb size={16} color="#fbbf24" style={{ fill: '#fbbf24' }} />
                            <span>All plans include GDPR-ready compliance & 14-day money-back guarantee on paid tiers</span>
                        </div>
                    </div>
                </div>
            </main>
            <MarketingFooter />

            <style>{`
                @media (max-width: 992px) {
                    .pricing-grid {
                        grid-template-columns: 1fr !important;
                        padding: 0 var(--sys-space-4);
                    }
                    .text-display {
                        font-size: 48px !important;
                        letter-spacing: -2px !important;
                    }
                    main {
                        padding-top: 80px !important;
                    }
                }
            `}</style>
        </div>
    );
}
