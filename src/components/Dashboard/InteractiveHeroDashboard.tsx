import { useState } from 'react';
import Dashboard from '../../pages/Dashboard';

export default function InteractiveHeroDashboard() {
    const [isInteractive, setIsInteractive] = useState(false);

    return (
        <div 
            className={`hero-dashboard-float ${isInteractive ? 'interactive' : ''}`}
            onMouseEnter={() => setIsInteractive(true)}
            onClick={() => setIsInteractive(true)}
            onMouseLeave={() => setIsInteractive(false)}
            style={{ 
                position: 'relative', 
                borderRadius: '12px', 
                overflowY: 'auto',
                overflowX: 'hidden',
                maxHeight: '520px',
                boxShadow: '0 40px 100px rgba(0, 0, 0, 0.1), 0 4px 20px rgba(0,0,0,0.05)',
                border: '1px solid var(--sys-color-border-default)',
                backgroundColor: 'var(--sys-color-bg-page)',
                transform: 'scale(0.9)',
                transformOrigin: 'top center',
                transition: 'all 0.3s ease',
            }}
        >
            <Dashboard />
            
            {!isInteractive && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: 'var(--sys-color-primary)',
                    color: '#fff',
                    padding: '12px 24px',
                    borderRadius: '100px',
                    fontWeight: 600,
                    fontSize: '16px',
                    pointerEvents: 'none',
                    boxShadow: '0 4px 12px rgba(13, 181, 167, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    zIndex: 20
                }}>
                    Hover to try it interactively &rarr;
                </div>
            )}
        </div>
    );
}
