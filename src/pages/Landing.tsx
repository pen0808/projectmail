import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { AlertTriangle, ArrowRight, XCircle, Rocket, Users, MessageSquare, Briefcase, MapPin, Shield, CheckCircle2, Target, Wand2, FileText, Edit3, Send, Zap, ChevronRight, Phone, Mail, Clock } from 'lucide-react';
import Button from '../components/Shared/Button';
import MarketingNavbar from '../components/Layout/MarketingNavbar';
import MarketingFooter from '../components/Layout/MarketingFooter';
import FAQAccordion from '../components/Shared/FAQAccordion';
import HeroMockupStack from '../components/Dashboard/HeroMockupStack';

export default function Landing() {
    const audienceRef = useRef<HTMLDivElement>(null);
    const testimonialRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cards = audienceRef.current?.querySelectorAll('.audience-card');
        if (!cards) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const card = entry.target as HTMLElement;
                        const idx = parseInt(card.dataset.index || '0');
                        setTimeout(() => card.classList.add('is-visible'), idx * 150);
                        observer.unobserve(card);
                    }
                });
            },
            { threshold: 0.1 }
        );

        cards.forEach((card) => observer.observe(card));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const testimonialCards = testimonialRef.current?.querySelectorAll('.testimonial-card-item');
        if (!testimonialCards) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const card = entry.target as HTMLElement;
                        const idx = Array.from(testimonialCards).indexOf(card);
                        setTimeout(() => card.classList.add('is-visible'), idx * 100);
                        observer.unobserve(card);
                    }
                });
            },
            { threshold: 0.1 }
        );

        testimonialCards.forEach((card) => observer.observe(card));
        return () => observer.disconnect();
    }, []);
    return (
        <div className="layout-root">
            <MarketingNavbar />

            <main className="layout-main" style={{ padding: 0 }}>
                {/* Hero Section */}
                <header className="hero" style={{ paddingTop: '128px', paddingBottom: '72px' }}>
                    {/* Animated Background Gradients */}
                    <div className="hero-bg-gradients">
                        <div className="hero-gradient-blob hero-gradient-1"></div>
                        <div className="hero-gradient-blob hero-gradient-2"></div>
                    </div>

                    <div className="container">
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '48px' }}>
                            <div className="hero-text-side" style={{ textAlign: 'center', maxWidth: '800px' }}>
                                <h1 className="hero-title text-h1" style={{ marginBottom: '24px', textAlign: 'center' }}>
                                    Generate structured <span style={{ color: 'var(--sys-color-primary-600)' }}>cold email sequences</span> in minutes
                                </h1>
                                <p className="hero-subtitle" style={{ marginBottom: '40px', textAlign: 'center', margin: '0 0 40px' }}>
                                    MailMint helps freelancers, founders, and small teams create clear, high-quality outreach emails without starting from scratch.
                                </p>
                                <div className="hero-actions" style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                                    <Link to="/signup">
                                        <Button variant="primary" size="lg">
                                            Get started for free <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                                        </Button>
                                    </Link>
                                </div>
                            </div>

                            <div className="hero-visual-side" style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: '-80px' }}>
                                <HeroMockupStack />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Why Choose Us Section */}
                <section id="why" className="section" style={{ backgroundColor: 'var(--sys-color-bg-page)', padding: '72px 0' }}>
                    <div className="container">
                        <div className="section-header" style={{ maxWidth: '700px', margin: '0 auto 64px', textAlign: 'center', position: 'sticky', top: '120px', zIndex: 10 }}>
                            <h2 className="section-title text-display" style={{ marginBottom: '16px', background: 'var(--sys-color-bg-page)', paddingBottom: '8px' }}>
                                Why <span style={{ color: 'var(--sys-color-primary-600)' }}>choose us?</span>
                            </h2>
                            <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)', background: 'var(--sys-color-bg-page)', paddingBottom: '8px' }}>MailMint bridges the gap between a blank screen and a high-converting outreach sequence.</p>
                        </div>

                        <div className="stacking-cards-wrapper">

                            {/* Card 1 */}
                            <div className="stacking-card" style={{ top: '240px', zIndex: 11 }}>
                                <div className="stacking-card-content">
                                    <div className="stacking-side">
                                        <div style={{ marginBottom: 'var(--sys-space-4)' }}>
                                            <XCircle color="var(--sys-color-danger)" size={32} />
                                        </div>
                                        <h3 className="text-h3" style={{ marginBottom: '16px', color: 'var(--sys-color-text-primary)' }}>Blank Screen Syndrome</h3>
                                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                            Staring at a blank screen while trying to craft the perfect high-converting email? Writing outreach templates from scratch is frustrating, time-consuming, and rarely effectively tested.
                                        </p>
                                    </div>
                                    <div className="stacking-side">
                                        <div style={{ marginBottom: 'var(--sys-space-4)' }}>
                                            <CheckCircle2 color="var(--sys-color-primary)" size={32} />
                                        </div>
                                        <h3 className="text-h3" style={{ marginBottom: '16px', color: 'var(--sys-color-primary)' }}>Tested Persuasion Angles</h3>
                                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                            MailMint eliminates the guesswork by instantly generating sequences built on proven psychological hooks. You start with high-converting, value-driven angles that immediately resonate with your prospects.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="stacking-card" style={{ top: '260px', zIndex: 12 }}>
                                <div className="stacking-card-content">
                                    <div className="stacking-side">
                                        <div style={{ marginBottom: 'var(--sys-space-4)' }}>
                                            <XCircle color="var(--sys-color-danger)" size={32} />
                                        </div>
                                        <h3 className="text-h3" style={{ marginBottom: '16px', color: 'var(--sys-color-text-primary)' }}>Guessing Follow-ups</h3>
                                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                            Guessing your follow-up sequence structure risks annoying prospects or being ignored entirely. Without a proven timeline, you are jumping completely in the dark hoping something sticks.
                                        </p>
                                    </div>
                                    <div className="stacking-side">
                                        <div style={{ marginBottom: 'var(--sys-space-4)' }}>
                                            <CheckCircle2 color="var(--sys-color-primary)" size={32} />
                                        </div>
                                        <h3 className="text-h3" style={{ marginBottom: '16px', color: 'var(--sys-color-primary)' }}>Strategic Delays</h3>
                                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                            Our framework naturally stages your follow-ups into a logical 4-part flow: Introduction, Reframe, Proof, and Breakup. You get the perfect cadence without overthinking the strategy.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Card 3 */}
                            <div className="stacking-card" style={{ top: '280px', zIndex: 13 }}>
                                <div className="stacking-card-content">
                                    <div className="stacking-side">
                                        <div style={{ marginBottom: 'var(--sys-space-4)' }}>
                                            <XCircle color="var(--sys-color-danger)" size={32} />
                                        </div>
                                        <h3 className="text-h3" style={{ marginBottom: '16px', color: 'var(--sys-color-text-primary)' }}>Generic Messaging</h3>
                                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                            Constantly reusing generic "just checking in" messaging creates massive inbox blindspots. You blend in with hundreds of other automated cadences instead of sparking actual human curiosity.
                                        </p>
                                    </div>
                                    <div className="stacking-side">
                                        <div style={{ marginBottom: 'var(--sys-space-4)' }}>
                                            <CheckCircle2 color="var(--sys-color-primary)" size={32} />
                                        </div>
                                        <h3 className="text-h3" style={{ marginBottom: '16px', color: 'var(--sys-color-primary)' }}>Smart Personalization</h3>
                                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                            Say goodbye to rigid templates. By inputting your specific product and precise target audience, every single email is dynamically generated to speak directly to your reader's pain.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Card 4 */}
                            <div className="stacking-card" style={{ top: '300px', zIndex: 14 }}>
                                <div className="stacking-card-content">
                                    <div className="stacking-side">
                                        <div style={{ marginBottom: 'var(--sys-space-4)' }}>
                                            <XCircle color="var(--sys-color-danger)" size={32} />
                                        </div>
                                        <h3 className="text-h3" style={{ marginBottom: '16px', color: 'var(--sys-color-text-primary)' }}>Manual Rewriting</h3>
                                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                            Spending your valuable hours manually rewriting identical pitches for different segments severely limits your scale. Your energy should be spent closing deals, not acting as an overworked copywriter.
                                        </p>
                                    </div>
                                    <div className="stacking-side">
                                        <div style={{ marginBottom: 'var(--sys-space-4)' }}>
                                            <CheckCircle2 color="var(--sys-color-primary)" size={32} />
                                        </div>
                                        <h3 className="text-h3" style={{ marginBottom: '16px', color: 'var(--sys-color-primary)' }}>Instant Export</h3>
                                        <p style={{ color: 'var(--sys-color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                            Generate a flawless sequence, tweak the tone in a click, and copy the whole package directly to your clipboard or CRM. Start sending immediately and scale your outreach effortlessly.
                                        </p>
                                    </div>
                                </div>
                            </div>


                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="section" style={{ backgroundColor: 'var(--sys-color-bg-surface)', padding: '72px 0' }}>
                    <div className="container">
                        <div className="section-header" style={{ textAlign: 'center', marginBottom: '64px' }}>
                            <h2 className="section-title text-display" style={{ marginBottom: '16px' }}>
                                How it <span style={{ color: 'var(--sys-color-primary-600)' }}>works</span>
                            </h2>
                            <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)' }}>Four simple steps to a perfect sequence.</p>
                        </div>

                        <div className="process-grid">
                            {[
                                { title: "Describe Your Offer", desc: "Fill in the form: what you sell, who you target, main benefit, and call to action.", icon: <FileText size={24} /> },
                                { title: "AI Generates Sequence", desc: "DeepSeek writes a 4-email sequence with subject lines, different angles, and a breakup email.", icon: <Wand2 size={24} /> },
                                { title: "Edit & Personalize", desc: "Tweak any email, change the tone, or hit 'rewrite' until it sounds like you.", icon: <Edit3 size={24} /> },
                                { title: "Copy & Send", desc: "Copy to clipboard and paste into Gmail, Outlook, or any email client.", icon: <Send size={24} /> }
                            ].map((step, index) => (
                                <div key={index} className="process-card">
                                    {/* Link Arrow on right edge (hidden on the last card) */}
                                    {index < 3 && (
                                        <div className="process-connector-arrow">
                                            <ChevronRight size={16} />
                                        </div>
                                    )}

                                    {/* Step Pill: bolts in a tinted pill */}
                                    <div className="process-step-pill">
                                        {[0, 1, 2, 3].map((boltIndex) => {
                                            const isActive = boltIndex <= index;
                                            return (
                                                <Zap
                                                    key={boltIndex}
                                                    size={12}
                                                    fill={isActive ? 'var(--sys-color-primary)' : 'transparent'}
                                                    color={isActive ? 'var(--sys-color-primary)' : 'rgba(13,181,167,0.35)'}
                                                />
                                            );
                                        })}
                                    </div>

                                    <div className="process-icon-wrapper">
                                        {step.icon}
                                    </div>
                                    <h3 className="process-title">{step.title}</h3>
                                    <p className="process-desc">{step.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="process-bottom-writeup">
                            <p>Generate a complete 4-email sequence in seconds. Stop writing drafts — start closing deals.</p>
                        </div>

                        <div className="boundary-section" style={{ marginTop: '40px', backgroundColor: 'rgba(13, 181, 167, 0.07)', padding: '20px 28px', borderRadius: 'var(--sys-radius-2xl, 24px)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <AlertTriangle size={20} style={{ color: 'var(--sys-color-primary)', flexShrink: 0 }} />
                            <p style={{ color: 'var(--sys-color-text-secondary)', margin: 0, fontSize: '14px', lineHeight: 1.6 }}>
                                <strong style={{ color: 'var(--sys-color-primary-dark, var(--sys-color-primary))', fontWeight: 700 }}>Tool Boundary:</strong> MailMint is a creation engine. Generate, refine, and copy your sequences to use with your preferred email provider.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Who It's For */}
                <section className="audience-section">
                    <div className="container">
                        <div className="section-header" style={{ textAlign: 'center', marginBottom: '64px' }}>
                            <h2 className="section-title text-display" style={{ marginBottom: '12px' }}>
                                Who is <span style={{ color: 'var(--sys-color-primary-600)' }}>MailMint for?</span>
                            </h2>
                            <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)' }}>No copywriting experience needed. No technical setup required.</p>
                        </div>

                        <div className="audience-grid" ref={audienceRef}>
                            {[
                                {
                                    icon: <Users size={22} />,
                                    role: "Freelancers",
                                    title: "Pitch more. Deliver more.",
                                    desc: "You wear every hat. MailMint handles the writing so you can focus on delivering work."
                                },
                                {
                                    icon: <Rocket size={22} />,
                                    role: "Startup Founders",
                                    title: "Validate faster than ever.",
                                    desc: "Time is your scarcest resource. Generate sequences in minutes, not hours."
                                },
                                {
                                    icon: <Briefcase size={22} />,
                                    role: "Small Business Owners",
                                    title: "Your own sales team in a box.",
                                    desc: "No sales team? No problem. Send professional outreach without hiring a copywriter."
                                },
                                {
                                    icon: <MessageSquare size={22} />,
                                    role: "Cold Email Beginners",
                                    title: "Start with a proven structure.",
                                    desc: "Never written a cold email before? MailMint gives you a proven structure to follow."
                                },
                                {
                                    icon: <Shield size={22} />,
                                    role: "Non-Technical Users",
                                    title: "No prompts. No complexity.",
                                    desc: "No complex setup, no automation rules. Just describe what you sell and go."
                                },
                                {
                                    icon: <Target size={22} />,
                                    role: "Consultants",
                                    title: "Win the engagement before the call.",
                                    desc: "Position your expertise in the first line. MailMint frames your value so prospects show up ready to buy."
                                }
                            ].map((item, index) => (
                                <div key={index} className="audience-card" data-index={index}>
                                    <div className="audience-icon-wrap">
                                        {item.icon}
                                    </div>
                                    <div className="audience-role-badge">{item.role}</div>
                                    <h3 className="audience-card-title">{item.title}</h3>
                                    <p className="audience-card-desc">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="section" style={{ backgroundColor: 'var(--sys-color-bg-surface)', padding: '72px 0', overflow: 'hidden' }}>
                    <div className="container" style={{ padding: 0, maxWidth: '100%' }}>
                        <div className="section-header" style={{ textAlign: 'center', marginBottom: '64px', padding: '0 var(--sys-space-6)' }}>
                            <h2 className="section-title text-display" style={{ marginBottom: '16px' }}>Testimonials</h2>
                            <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>Loved by freelancers, founders, and sales teams. From blank page to booked calls.</p>
                        </div>

                        <div className="testimonial-wrapper">
                            <div className="testimonial-scroll-container">
                                <div className="testimonial-marquee-track">
                                    {[
                                        { quote: "MailMint cut my outreach writing time in half. The 4-email framework is exactly what I needed.", author: "Alex R.", role: "SaaS Founder", gender: 'male', color: '#0DB5A7' },
                                        { quote: "Simple, clean, and actually useful. I love that it doesn't try to send the emails for me.", author: "Sarah J.", role: "Growth Consultant", gender: 'female', color: '#EC4899' },
                                        { quote: "As a freelancer, I needed a way to pitch faster. MailMint makes it incredibly easy.", author: "Michael T.", role: "Creative Director", gender: 'male', color: '#6366F1' },
                                        { quote: "I use MailMint to generate the bones of my sequences. It saves me about 4 hours per client project.", author: "Emma L.", role: "Freelance Copywriter", gender: 'female', color: '#8B5CF6' },
                                        { quote: "Finally a tool that understands the psychology of outreach. The breakup email alone has doubled our response rate.", author: "David K.", role: "Agency Owner", gender: 'male', color: '#F59E0B' },
                                        { quote: "I was terrified of cold email. MailMint gave me the confidence to start, and we closed our first lead within a week.", author: "Sonia M.", role: "SMB Owner", gender: 'female', color: '#0A9D91' },
                                        { quote: "Our team moves fast, and MailMint keeps up. The tone-switching feature is a game-changer for our segments.", author: "Jordan P.", role: "Marketing Lead", gender: 'male', color: '#4F46E5' },
                                        { quote: "The subject lines are actually good. Not spammy, just human. It's the only AI tool I use daily.", author: "Chris B.", role: "SDR", gender: 'male', color: '#087E74' },
                                        // Duplicate for marquee loop
                                        { quote: "MailMint cut my outreach writing time in half. The 4-email framework is exactly what I needed.", author: "Alex R.", role: "SaaS Founder", gender: 'male', color: '#0DB5A7' },
                                        { quote: "Simple, clean, and actually useful. I love that it doesn't try to send the emails for me.", author: "Sarah J.", role: "Growth Consultant", gender: 'female', color: '#EC4899' },
                                        { quote: "As a freelancer, I needed a way to pitch faster. MailMint makes it incredibly easy.", author: "Michael T.", role: "Creative Director", gender: 'male', color: '#6366F1' },
                                        { quote: "I use MailMint to generate the bones of my sequences. It saves me about 4 hours per client project.", author: "Emma L.", role: "Freelance Copywriter", gender: 'female', color: '#8B5CF6' },
                                        { quote: "Finally a tool that understands the psychology of outreach. The breakup email alone has doubled our response rate.", author: "David K.", role: "Agency Owner", gender: 'male', color: '#F59E0B' },
                                        { quote: "I was terrified of cold email. MailMint gave me the confidence to start, and we closed our first lead within a week.", author: "Sonia M.", role: "SMB Owner", gender: 'female', color: '#0A9D91' },
                                        { quote: "Our team moves fast, and MailMint keeps up. The tone-switching feature is a game-changer for our segments.", author: "Jordan P.", role: "Marketing Lead", gender: 'male', color: '#4F46E5' },
                                        { quote: "The subject lines are actually good. Not spammy, just human. It's the only AI tool I use daily.", author: "Chris B.", role: "SDR", gender: 'male', color: '#087E74' }
                                    ].map((t, i) => (
                                        <div key={i} className="testimonial-card-item">
                                            <div className="testimonial-user-info">
                                                <div className="testimonial-avatar" style={{ background: t.color }}>
                                                    {t.gender === 'male' ? (
                                                        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '28px', height: '28px', opacity: 0.9 }}>
                                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                            <circle cx="12" cy="7" r="4" />
                                                        </svg>
                                                    ) : (
                                                        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '28px', height: '28px', opacity: 0.9 }}>
                                                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                                            <circle cx="9" cy="7" r="4" />
                                                            <path d="M19 12l2 2-2 2" />
                                                            <path d="M19 14h-4" />
                                                        </svg>
                                                    )
                                                    }
                                                </div>
                                                <div>
                                                    <p className="testimonial-name">{t.author}</p>
                                                    <p className="testimonial-role">{t.role}</p>
                                                </div>
                                            </div>
                                            <p className="testimonial-text" style={{ fontStyle: 'normal', marginTop: '12px' }}>"{t.quote}"</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="section" style={{ backgroundColor: 'var(--sys-color-bg-page)', padding: '72px 0' }}>
                    <div className="container">
                        <FAQAccordion />
                    </div>
                </section>

                {/* Final CTA */}
                <section className="cta-stripe-section" style={{ padding: '96px var(--sys-space-6)' }}>
                    <div className="cta-stripe-bg">
                        <div className="cta-stripe-overlay"></div>
                    </div>
                    <div className="cta-glow-effect"></div>

                    <div className="container cta-content-z">
                        <h2 className="text-display" style={{ marginBottom: '24px' }}>Ready to craft your next win?</h2>
                        <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)', marginBottom: '40px' }}>
                            Join the founders and freelancers using MailMint to build high-converting outreach sequences in seconds.
                        </p>
                        <Link to="/signup">
                            <Button variant="primary" size="lg">
                                Get started for free <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                            </Button>
                        </Link>
                        <p style={{ marginTop: '24px', color: 'var(--sys-color-text-secondary)', fontSize: '14px' }}>
                            Free during Early Access. No credit card required.
                        </p>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="section" style={{ backgroundColor: 'var(--sys-color-bg-page)', padding: '72px 0' }}>
                    <div className="container" style={{ maxWidth: '1200px' }}>
                        <div className="contact-section-container">
                            {/* Left Side: Form */}
                            <div className="contact-form-side">
                                <h2 className="text-display" style={{ marginBottom: '16px', textAlign: 'left' }}>Get in touch</h2>
                                <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)', marginBottom: '48px', maxWidth: '500px' }}>
                                    We are deeply committed to delivering unparalleled service and unwavering support to ensure your MailMint experience exceeds every expectation.
                                </p>

                                <form onSubmit={(e) => e.preventDefault()}>
                                    <div className="form-group">
                                        <label className="form-label">Email <span>*</span></label>
                                        <input type="email" className="form-input" placeholder="you@example.com" required />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Description <span>*</span></label>
                                        <textarea className="form-textarea" placeholder="Tell us what you need help with..." style={{ height: '160px', resize: 'none' }} required></textarea>
                                    </div>

                                    <Button variant="primary" size="lg" style={{ width: '100%', marginTop: '8px' }}>
                                        Send message
                                    </Button>
                                </form>
                            </div>

                            {/* Right Side: Info Blocks */}
                            <div className="contact-info-side">
                                <div className="info-block primary">
                                    <div className="info-icon">
                                        <MapPin size={24} />
                                    </div>
                                    <div className="info-content">
                                        <div className="info-label">Address</div>
                                        <div className="info-value">
                                            3680 Schamberger Pass, North Catalina<br />
                                            01984-8381
                                        </div>
                                    </div>
                                </div>

                                <div className="info-block">
                                    <div className="info-icon">
                                        <Phone size={24} />
                                    </div>
                                    <div className="info-content">
                                        <div className="info-label">Contact</div>
                                        <div className="info-value">
                                            Talk to us and see how we can work<br />
                                            +1 (800) 140-0147
                                        </div>
                                    </div>
                                </div>

                                <div className="info-block">
                                    <div className="info-icon">
                                        <Mail size={24} />
                                    </div>
                                    <div className="info-content">
                                        <div className="info-label">Email</div>
                                        <div className="info-value">
                                            We're usually replying within 24 hours<br />
                                            hello@mailmint.ai
                                        </div>
                                    </div>
                                </div>

                                <div className="info-block">
                                    <div className="info-icon">
                                        <Clock size={24} />
                                    </div>
                                    <div className="info-content">
                                        <div className="info-label">Working Hours</div>
                                        <div className="info-value">
                                            Mon To Sat - 10 am To 7 pm<br />
                                            Sunday - 11am To 5 pm
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <MarketingFooter />
        </div>
    );
}
