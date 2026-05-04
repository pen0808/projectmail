import { Link } from 'react-router-dom';

export default function MarketingFooter() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--sys-color-text-primary)' }}>
                            <img src="/Footer logo.svg" alt="MailMint" style={{ height: '24px', width: 'auto' }} />
                        </Link>
                        <p>The AI-powered creation engine that helps you generate, edit, and perfect high-converting cold email sequences.</p>
                    </div>
                    <div className="footer-column">
                        <h4>Product</h4>
                        <ul className="footer-links">
                            <li><Link to="/why">Why MailMint</Link></li>
                            <li><Link to="/pricing">Pricing</Link></li>
                            <li><Link to="/login">Sign In</Link></li>
                            <li><Link to="/signup">Get Started</Link></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h4>Company</h4>
                        <ul className="footer-links">
                            <li><Link to="/contact">Contact Us</Link></li>
                            <li><a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h4>Legal</h4>
                        <ul className="footer-links">
                            <li><Link to="/privacy">Privacy Policy</Link></li>
                            <li><Link to="/terms">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} MailMint AI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
