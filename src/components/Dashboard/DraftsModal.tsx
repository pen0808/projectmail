import { useState, useEffect } from 'react';
import { X, Calendar, User as UserIcon, Trash2, ArrowRight } from 'lucide-react';
import Button from '../Shared/Button';

interface DraftsModalProps {
    onClose: () => void;
    onLoadDraft: (draft: any) => void;
}

export default function DraftsModal({ onClose, onLoadDraft }: DraftsModalProps) {
    const [drafts, setDrafts] = useState<any[]>([]);

    useEffect(() => {
        const savedDrafts = localStorage.getItem('mailmint_drafts');
        if (savedDrafts) {
            try {
                setDrafts(JSON.parse(savedDrafts));
            } catch(e) {
                console.error('Failed to parse drafts', e);
            }
        }
    }, []);

    const handleDelete = (id: string) => {
        if (confirm('Delete this draft?')) {
            const newDrafts = drafts.filter(d => d.id !== id);
            setDrafts(newDrafts);
            localStorage.setItem('mailmint_drafts', JSON.stringify(newDrafts));
        }
    };

    return (
        <div className="library-overlay-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
            <div className="library-overlay-panel">
                <button className="library-modal-close" onClick={onClose} title="Close Drafts">
                    <X size={20} />
                </button>
                <div className="container library-scroll-area">
                    <div className="library-header">
                        <div>
                            <h1 className="text-h1">Drafts</h1>
                            <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)' }}>
                                Your unsaved work
                            </p>
                        </div>
                    </div>

                    {drafts.length === 0 ? (
                        <div className="workspace-empty">
                            <h3 className="text-h3">No drafts</h3>
                            <p>You don't have any unsaved work right now.</p>
                        </div>
                    ) : (
                        <div className="library-grid">
                            {drafts.map(draft => (
                                <div key={draft.id} className="library-card">
                                    <div className="library-card-header">
                                        <div className="library-card-tone">{draft.content?.input?.tone || 'Draft'}</div>
                                        <div className="library-card-date">
                                            <Calendar size={14} />
                                            {new Date(draft.lastUpdated).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <h3 className="library-card-title">
                                        {draft.content?.input?.offer 
                                            ? (draft.content.input.offer.length > 60 ? draft.content.input.offer.slice(0, 57) + '…' : draft.content.input.offer)
                                            : 'Empty draft'}
                                    </h3>
                                    <div className="library-card-meta">
                                        <div className="meta-item">
                                            <UserIcon size={14} />
                                            <span>{draft.content?.input?.audience || 'No audience'}</span>
                                        </div>
                                    </div>
                                    <div className="library-card-footer">
                                        <Button variant="ghost" size="sm" onClick={() => handleDelete(draft.id)} title="Delete draft">
                                            <Trash2 size={16} />
                                        </Button>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                                            <Button variant="secondary" size="sm" onClick={() => onLoadDraft(draft)}>
                                                <ArrowRight size={16} style={{ marginRight: '6px' }} />
                                                Resume
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
