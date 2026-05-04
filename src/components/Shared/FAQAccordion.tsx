import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQAccordion() {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            q: "Does MailMint send my emails directly?",
            a: "No. MailMint is a creation engine, not a sending platform. Once your sequence is perfected, you copy it to your clipboard and use it with your preferred email tool like Apollo, Lemlist, or Outreach."
        },
        {
            q: "Who is MailMint specifically for?",
            a: "It's built for freelancers, startup founders, and small teams who need high-quality cold outreach without spending hours writing copy or learning complex AI prompting."
        },
        {
            q: "Can I edit the generated emails?",
            a: "Absolutely. You have full control to edit every word, rewrite specific steps, or regenerate entire emails until they perfectly match your voice."
        },
        {
            q: "How is this different from ChatGPT?",
            a: "Generic AI often outputs 'fluff' like 'I hope this finds you well.' MailMint uses a structured framework that rotates angles (Pain, ROI, Curiosity) and follows strict outreach best practices automatically."
        },
        {
            q: "Can I reuse my sequences?",
            a: "Yes. Every sequence you create can be saved to your library, allowing you to quickly reuse and adapt your best-performing copy for future campaigns."
        },
        {
            q: "Is it beginner-friendly?",
            a: "Yes. There is no technical setup. Just enter your product details and audience, and the engine handles the structure and copy for you."
        }
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', alignItems: 'center' }} className="faq-main-wrapper">
            <div style={{ textAlign: 'center', maxWidth: '700px' }}>
                <h2 className="text-display" style={{ marginBottom: '16px' }}>
                    Frequently <span style={{ color: 'var(--sys-color-primary-600)' }}>Asked Questions</span>
                </h2>
                <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)' }}>Everything you need to know about the product and creation process.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', maxWidth: '1000px' }}>
                {faqs.map((faq, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <div
                            key={index}
                            className="faq-item"
                            style={{
                                backgroundColor: 'var(--sys-color-bg-card)',
                                borderRadius: '16px',
                                border: 'none',
                                overflow: 'hidden',
                                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                                boxShadow: isOpen ? '0 10px 30px rgba(0, 0, 0, 0.05)' : '0 2px 12px rgba(0, 0, 0, 0.02)',
                            }}
                        >
                            <div
                                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                style={{ padding: '8px 32px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                            >
                                <span style={{ fontWeight: 600, fontSize: '18px', color: isOpen ? 'var(--sys-color-primary)' : 'var(--sys-color-text-primary)' }}>{faq.q}</span>
                                {isOpen ? <ChevronUp size={20} color="var(--sys-color-primary)" /> : <ChevronDown size={20} color="var(--sys-color-text-muted)" />}
                            </div>
                            <div style={{ padding: isOpen ? '0 32px 16px' : '0 32px 0', maxHeight: isOpen ? '500px' : '0', opacity: isOpen ? 1 : 0, transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)', color: 'var(--sys-color-text-secondary)', lineHeight: 1.6, overflow: 'hidden' }}>
                                {faq.a}
                            </div>
                        </div>
                    )
                })}
            </div>
            <style>{`
                .faq-item:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 24px rgba(0,0,0,0.06);
                }
                @media (max-width: 768px) {
                    .faq-main-wrapper {
                        gap: 32px !important;
                    }
                }
            `}</style>
        </div>
    );
}
