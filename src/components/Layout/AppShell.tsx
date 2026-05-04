import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Library as LibraryIcon, FileText, LogOut, ChevronDown, User, CreditCard, HelpCircle } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useProfileStore } from '../../store/useProfileStore';
import { useState, useRef, useEffect } from 'react';
import { getUserSequences } from '../../services/db';

interface AppShellProps {
    children: React.ReactNode;
    onDraftsClick?: () => void;
}

export default function AppShell({ children, onDraftsClick }: AppShellProps) {
    const { signOut, user } = useAuthStore();
    const { username, avatarUrl } = useProfileStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [libraryCount, setLibraryCount] = useState<number | null>(null);
    const [draftsCount, setDraftsCount] = useState<number>(0);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setShowProfileMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (user) {
            getUserSequences(user.id)
                .then(data => setLibraryCount(data.length))
                .catch(err => console.error('Failed to load library count:', err));
        }
    }, [user, location.pathname]); // Update when navigating, to reflect changes like new saves

    useEffect(() => {
        const updateDraftsCount = () => {
            const savedDrafts = localStorage.getItem('mailmint_drafts');
            if (savedDrafts) {
                try {
                    const drafts = JSON.parse(savedDrafts);
                    setDraftsCount(drafts.length);
                } catch (e) {
                    setDraftsCount(0);
                }
            } else {
                setDraftsCount(0);
            }
        };

        updateDraftsCount();
        const intervalId = setInterval(updateDraftsCount, 1000);
        return () => clearInterval(intervalId);
    }, []);

    const handleSignOut = async () => {
        await signOut();
        navigate('/');
    };

    const isActive = (path: string) => location.pathname === path;

    const displayName = user?.user_metadata?.full_name || user?.email || 'User';
    const shortName = displayName.charAt(0).toUpperCase();

    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <Link to="/" className="sidebar-logo">
                        <img 
                            src="/Footer logo.svg" 
                            alt="MailMint" 
                            style={{ height: '26px', width: 'auto', display: 'block' }} 
                        />
                    </Link>
                </div>

                <nav className="sidebar-nav">
                    <Link
                        to="/app"
                        className={`sidebar-link ${isActive('/app') ? 'active' : ''}`}
                    >
                        <Layout size={20} />
                        <span>Dashboard</span>
                    </Link>
                    <Link
                        to="/library"
                        className={`sidebar-link ${isActive('/library') ? 'active' : ''}`}
                    >
                        <LibraryIcon size={20} />
                        <span>Templates {libraryCount !== null ? `(${libraryCount})` : ''}</span>
                    </Link>
                    <button 
                        className="sidebar-link" 
                        onClick={onDraftsClick}
                        style={{ width: '100%', textAlign: 'left' }}
                    >
                        <FileText size={20} />
                        <span>Drafts {draftsCount > 0 ? `(${draftsCount})` : ''}</span>
                    </button>
                </nav>

                <div className="sidebar-footer" ref={menuRef}>
                    <div className="profile-section">
                        <button 
                            className={`profile-trigger ${showProfileMenu ? 'active' : ''}`}
                            onClick={() => setShowProfileMenu(!showProfileMenu)}
                        >
                            <div className="profile-avatar">
                                {avatarUrl ? (
                                    <img src={avatarUrl} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                ) : (
                                    username ? username.charAt(0).toUpperCase() : shortName
                                )}
                            </div>
                            <div className="profile-info">
                                <span className="profile-name">{username || displayName.split('@')[0]}</span>
                                <span className="profile-status">Active</span>
                            </div>
                            <ChevronDown size={14} className={`profile-chevron ${showProfileMenu ? 'rotate' : ''}`} />
                        </button>

                        {showProfileMenu && (
                            <div className="profile-menu">
                                <div className="profile-menu-header">
                                    <div className="profile-full-name">{username || displayName.split('@')[0]}</div>
                                    <div className="profile-email">{user?.email}</div>
                                </div>
                                <div className="profile-menu-divider" />
                                <div className="profile-menu-content">
                                    <button onClick={() => navigate('/profile')} className="profile-menu-item">
                                        <User size={16} />
                                        <span>Profile</span>
                                    </button>
                                    <button onClick={() => navigate('/pricing')} className="profile-menu-item">
                                        <CreditCard size={16} />
                                        <span>Upgrade Plan</span>
                                    </button>

                                </div>
                                <div className="profile-menu-divider" />
                                <div className="profile-menu-content">
                                    <button onClick={() => navigate('/#contact')} className="profile-menu-item">
                                        <HelpCircle size={16} />
                                        <span>Help</span>
                                    </button>
                                    <button onClick={handleSignOut} className="profile-menu-item logout">
                                        <LogOut size={16} />
                                        <span>Sign out</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

            <main className="app-main">
                {children}
            </main>
        </div>
    );
}
