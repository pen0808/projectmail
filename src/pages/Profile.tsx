import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, User as UserIcon, Upload } from 'lucide-react';
import Button from '../components/Shared/Button';
import { useProfileStore } from '../store/useProfileStore';

export default function Profile() {
    const navigate = useNavigate();
    const { username, avatarUrl, updateProfile } = useProfileStore();
    
    const [localUsername, setLocalUsername] = useState(username);
    const [localAvatarUrl, setLocalAvatarUrl] = useState(avatarUrl || '');
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setLocalUsername(username);
        setLocalAvatarUrl(avatarUrl || '');
    }, [username, avatarUrl]);

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            navigate('/app');
        }
    };

    const handleSave = () => {
        updateProfile({
            username: localUsername,
            avatarUrl: localAvatarUrl,
        });
        navigate('/app');
    };

    const handleCancel = () => {
        navigate('/app');
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setLocalAvatarUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="library-overlay-backdrop" onClick={handleBackdropClick}>
            <div className="library-overlay-panel" style={{ maxWidth: '500px', margin: 'auto', height: 'auto', borderRadius: '12px' }}>
                <button className="library-modal-close" onClick={handleCancel} title="Close Profile">
                    <X size={20} />
                </button>
                <div className="container" style={{ padding: '32px' }}>
                    <div style={{ marginBottom: '24px' }}>
                        <h2 className="text-h2">Profile</h2>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
                        <div 
                            onClick={() => fileInputRef.current?.click()}
                            style={{
                                width: '100px',
                                height: '100px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--sys-color-surface-hover)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '36px',
                                color: 'var(--sys-color-text-secondary)',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            title="Click to upload avatar"
                        >
                            {localAvatarUrl ? (
                                <img src={localAvatarUrl} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                localUsername ? localUsername.charAt(0).toUpperCase() : <UserIcon size={48} />
                            )}
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                backgroundColor: 'rgba(0,0,0,0.3)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                opacity: 0,
                                transition: 'opacity 0.2s',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
                            >
                                <Upload size={24} color="white" />
                            </div>
                        </div>
                        <input 
                            type="file" 
                            accept="image/*" 
                            ref={fileInputRef} 
                            style={{ display: 'none' }} 
                            onChange={handleFileChange}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="form-group">
                            <label className="form-label">Username</label>
                            <input
                                type="text"
                                className="form-input"
                                value={localUsername}
                                onChange={(e) => setLocalUsername(e.target.value)}
                                placeholder="Enter username"
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px' }}>
                        <Button variant="ghost" onClick={handleCancel}>
                            Cancel
                        </Button>
                        <Button variant="primary" onClick={handleSave}>
                            Save Changes
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
