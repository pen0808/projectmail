import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface MarketingNavbarProps {
    className?: string;
    style?: React.CSSProperties;
}

export default function MarketingNavbar({ className, style }: MarketingNavbarProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Prevent scroll when menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/#why', label: 'Why MailMint', isAnchor: true },
        { to: '/pricing', label: 'Pricing' },
        { to: '/#contact', label: 'Contact', isAnchor: true },
    ];

    const baseLinkStyle = {
        fontFamily: 'Inter, sans-serif',
        fontSize: '14px',
        fontWeight: 500,
        color: '#006B62',
        textDecoration: 'none',
        padding: '8px 12px',
        borderRadius: '6px',
        transition: 'all 0.2s ease',
        outline: 'none',
        backgroundColor: 'transparent',
        border: 'none',
    };

    const closeMenu = () => setMobileMenuOpen(false);

    return (
        <>
            {/* Backdrop Overlay */}
            {mobileMenuOpen && (
                <div
                    onClick={closeMenu}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.05)',
                        backdropFilter: 'blur(4px)',
                        WebkitBackdropFilter: 'blur(4px)',
                        zIndex: 999,
                        animation: 'fadeIn 0.3s ease-out',
                    }}
                />
            )}

            <nav
                className={className}
                style={{
                    position: 'fixed',
                    top: '12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 'calc(100% - 24px)',
                    maxWidth: '1200px',
                    height: '52px',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    borderRadius: '999px',
                    border: '1px solid rgba(222, 226, 230, 0.6)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04), 0 8px 24px rgba(0, 0, 0, 0.04)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 16px',
                    zIndex: 1000,
                    ...style,
                }}
            >
                <Link
                    to="/"
                    onClick={closeMenu}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        textDecoration: 'none',
                        padding: '4px 8px',
                        marginLeft: '-8px',
                        borderRadius: '6px',
                        outline: 'none',
                    }}
                >
                    <img
                        src="/Nav bar logo.svg"
                        alt="MailMint"
                        style={{ height: '26px', width: 'auto', display: 'block' }}
                    />
                </Link>

                {/* Desktop Menu */}
                <div
                    className="nav-links-desktop"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                    }}
                >
{navLinks.map((link) => (
                            link.isAnchor ? (
                                <a
                                    key={link.label}
                                    href={link.to}
                                    style={baseLinkStyle}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.color = '#0DB5A7';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.color = '#006B62';
                                    }}
                                >
                                    {link.label}
                                </a>
                            ) : (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    style={baseLinkStyle}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.color = '#0DB5A7';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.color = '#006B62';
                                    }}
                                >
                                    {link.label}
                                </Link>
                            )
                        ))}
                </div>

                <div
                    className="nav-actions-desktop"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        marginRight: '-4px',
                    }}
                >
                    <Link to="/login" style={{ textDecoration: 'none' }}>
                        <span
                            className="nav-btn-secondary"
                            style={{
                                fontFamily: 'Inter, sans-serif',
                                fontSize: '14px',
                                fontWeight: 500,
                                color: '#006B62',
                                padding: '8px 16px',
                                borderRadius: '999px',
                                transition: 'all 0.15s ease',
                                cursor: 'pointer',
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.color = '#0DB5A7')}
                            onMouseOut={(e) => (e.currentTarget.style.color = '#006B62')}
                        >
                            Log in
                        </span>
                    </Link>
                    <Link to="/signup" style={{ textDecoration: 'none' }}>
                        <span
                            className="nav-btn-primary"
                            style={{
                                fontFamily: 'Inter, sans-serif',
                                fontSize: '14px',
                                fontWeight: 600,
                                color: '#FFFFFF',
                                backgroundColor: '#0DB5A7',
                                padding: '8px 20px',
                                borderRadius: '999px',
                                transition: 'all 0.2s ease',
                                cursor: 'pointer',
                                display: 'inline-block',
                            }}
                            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#087E74')}
                            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#0DB5A7')}
                        >
                            Get started
                        </span>
                    </Link>
                </div>

                {/* Mobile Hamburger Toggle */}
                <button
                    className="mobile-menu-toggle"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                    style={{
                        display: 'none',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '8px',
                        borderRadius: '12px',
                        transition: 'all 0.2s ease',
                        outline: 'none',
                        zIndex: 1001,
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'rgba(13, 181, 167, 0.08)')}
                    onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                    {mobileMenuOpen ? <X size={22} color="#006B62" /> : <Menu size={22} color="#006B62" />}
                </button>

                {/* Mobile Dropdown Menu */}
                <div
                    className={`mobile-nav-panel ${mobileMenuOpen ? 'open' : ''}`}
                    style={{
                        position: 'absolute',
                        top: '64px',
                        left: '0',
                        right: '0',
                        backgroundColor: 'white',
                        borderRadius: '24px',
                        padding: '24px 16px',
                        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.12)',
                        border: '1px solid rgba(222, 226, 230, 0.6)',
                        display: 'none',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '8px',
                        opacity: 0,
                        transform: 'translateY(-10px) scale(0.98)',
                        pointerEvents: 'none',
                        transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                >
                    {navLinks.map((link) => (
                        link.isAnchor ? (
                            <a
                                key={link.label}
                                href={link.to}
                                onClick={closeMenu}
                                style={{
                                    ...baseLinkStyle,
                                    fontSize: '18px',
                                    padding: '12px 24px',
                                    display: 'block',
                                    width: '100%',
                                    textAlign: 'center',
                                }}
                            >
                                {link.label}
                            </a>
                        ) : (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={closeMenu}
                                style={{
                                    ...baseLinkStyle,
                                    fontSize: '18px',
                                    padding: '12px 24px',
                                    display: 'block',
                                    width: '100%',
                                    textAlign: 'center',
                                }}
                            >
                                {link.label}
                            </Link>
                        )
                    ))}

                    <div style={{ marginTop: '12px', paddingTop: '16px', borderTop: '1px solid #f1f3f5', display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', alignItems: 'center' }}>
                        <Link to="/login" onClick={closeMenu} style={{ textDecoration: 'none', width: '100%', maxWidth: '280px' }}>
                            <div style={{
                                textAlign: 'center',
                                padding: '14px',
                                borderRadius: '16px',
                                backgroundColor: '#f8f9fa',
                                color: '#006B62',
                                fontWeight: 600,
                                fontSize: '15px'
                            }}>
                                Log in
                            </div>
                        </Link>
                        <Link to="/signup" onClick={closeMenu} style={{ textDecoration: 'none', width: '100%', maxWidth: '280px' }}>
                            <div style={{
                                textAlign: 'center',
                                padding: '14px',
                                borderRadius: '16px',
                                backgroundColor: '#0DB5A7',
                                color: 'white',
                                fontWeight: 600,
                                fontSize: '15px',
                                boxShadow: '0 4px 12px rgba(13, 181, 167, 0.2)'
                            }}>
                                Get started
                            </div>
                        </Link>
                    </div>
                </div>

                <style>{`
                    @keyframes fadeIn {
                        from { opacity: 0; }
                        to { opacity: 1; }
                    }
                    
                    @media (max-width: 820px) {
                        .nav-links-desktop {
                            display: none !important;
                        }
                        .nav-actions-desktop {
                            display: none !important;
                        }
                        .mobile-menu-toggle {
                            display: flex !important;
                        }
                        .mobile-nav-panel {
                            display: flex !important;
                        }
                    }

                    .mobile-nav-panel.open {
                        opacity: 1 !important;
                        transform: translateY(0) scale(1) !important;
                        pointer-events: auto !important;
                    }

                    @media (max-width: 540px) {
                        nav {
                            top: 8px !important;
                        }
                        .mobile-nav-panel {
                            top: 60px !important;
                        }
                    }
                `}</style>
            </nav>
        </>
    );
}