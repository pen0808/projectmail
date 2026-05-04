import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export default function HeroAnimation() {
    const [step, setStep] = useState(0);

    const emails = [
        { angle: 'Value Hook', subject: 'A better way to prospect', body: 'Hi {{first_name}},\n\nNoticed you are scaling the sales team fast at {{company}}.\n\nMost founders spending hours on email templates see diminishing returns. MailMint builds dynamic 4-touch sequences in seconds.\n\nWorth a sync?' },
        { angle: 'Reframe', subject: 'Re: A better way to prospect', body: 'If it helps frame the problem:\n\nIf reps are copy/pasting generic Follow-Up 2, engagement drops. Re-angling the follow-up increases reply rates by 40%.\n\nThoughts?' },
        { angle: 'Proof', subject: 'Re: A better way to prospect', body: 'Just to clarify the impact:\n\nOur Early Access users book 3x more meetings per 100 sends simply because the AI enforces angle rotation.\n\nOpen to exploring?' },
        { angle: 'Exit', subject: 'Closing the loop', body: 'Haven\'t heard back, assuming this isn\'t a priority for {{company}} right now.\n\nI\'ll stop reaching out. If you ever want to fix the reply rate issue, you know where to find us.' },
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setStep((prev) => (prev + 1) % 5);
        }, 2200);
        return () => clearInterval(timer);
    }, []);

    return (
        <div style={{ width: '100%', maxWidth: '800px', margin: '0 auto', backgroundColor: '#022020', borderRadius: '12px', boxShadow: '0 24px 48px rgba(0,0,0,0.2)', overflow: 'hidden', textAlign: 'left', border: '1px solid #1a3d3a' }}>
            <div style={{ display: 'flex', gap: '8px', padding: '16px', borderBottom: '1px solid #1a3d3a', backgroundColor: '#043f3a' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#22C55E' }} />
            </div>
            <div style={{ padding: '24px', color: '#e6faf9', fontFamily: 'var(--sys-font-mono)', fontSize: '14px', lineHeight: '1.6', height: '340px', position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#50cecc', marginBottom: '24px' }}>
                    <ChevronRight size={18} /> Generating Validation & Re-Angling Sequence...
                </div>
                
                {step === 0 && <div className="blink_me" style={{ color: '#8fe3de' }}>Applying Anti-Generic Filters and assembling structure...</div>}

                {step > 0 && (
                    <div style={{ animation: 'fadeIn 0.4s', padding: '16px', backgroundColor: '#043f3a', borderRadius: '8px', borderLeft: '4px solid #0db5a7' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '12px', color: '#8fe3de', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            <span>Angle Used: {emails[step - 1].angle}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={14} color="#22C55E"/> Validated</span>
                        </div>
                        <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Subject: {emails[step - 1].subject}</div>
                        <div style={{ whiteSpace: 'pre-wrap', color: '#bdefec' }}>{emails[step - 1].body}</div>
                    </div>
                )}
            </div>
            <style>{`
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                .blink_me { animation: blinker 1s linear infinite; }
                @keyframes blinker { 50% { opacity: 0; } }
            `}</style>
        </div>
    );
}
