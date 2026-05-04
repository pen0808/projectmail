const StaticDashboardReplica = () => {
    return (
        <div style={{
            width: '100%',
            height: '100%',
            background: '#f8f9fa',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            borderRadius: '16px'
        }}>
            <img 
                src="/images/dashboard-screenshot.png" 
                alt="MailMint Dashboard" 
                style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '14px' }}
            />
        </div>
    );
};

export default function HeroMockupStack() {
    return (
        <div className="hero-mockup-wrapper">
            <div className="mockup-stack">
                {/* Back Left Card: Straighten by keeping transform stable */}
                <div className="tablet-mockup back-left">
                    <div className="tablet-screen">
                        <StaticDashboardReplica />
                    </div>
                </div>
                
                {/* Middle Card */}
                <div className="tablet-mockup middle">
                    <div className="tablet-screen">
                        <StaticDashboardReplica />
                    </div>
                </div>
                
                {/* Front Card */}
                <div className="tablet-mockup front">
                    <div className="tablet-screen">
                        <StaticDashboardReplica />
                    </div>
                </div>
            </div>
        </div>
    );
}
