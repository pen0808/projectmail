import { useState, useEffect } from 'react';
import { getUserSequences, deleteSequence } from '../services/db';
import { useAuthStore } from '../store/useAuthStore';
import Button from '../components/Shared/Button';
import { Search, Trash2, ArrowRight, Calendar, User as UserIcon, AlertTriangle, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ErrorDisplay from '../components/Shared/ErrorDisplay';

export default function Library() {
    const [sequences, setSequences] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState<any>(null);
    const [pendingLoadId, setPendingLoadId] = useState<string | null>(null);
    const [showOverwriteModal, setShowOverwriteModal] = useState(false);
    const { user } = useAuthStore();
    const navigate = useNavigate();

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            navigate('/app');
        }
    };

    useEffect(() => {
        if (user) {
            loadSequences();
        }
    }, [user]);

    const loadSequences = async () => {
        setLoading(true);
        setFetchError(null);
        try {
            const data = await getUserSequences(user!.id);
            setSequences(data);
        } catch (error: any) {
            console.error('Failed to load sequences:', error);
            setFetchError(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this sequence?')) {
            try {
                await deleteSequence(id);
                setSequences(prev => prev.filter(s => s.id !== id));
            } catch (error: any) {
                console.error('Delete failed:', error);
                setFetchError(error);
            }
        }
    };

    const handleOpenClick = (id: string) => {
        const isSaved = localStorage.getItem('sequence_is_saved');

        // Show modal if there is unsaved work in the dashboard
        if (isSaved !== 'true') {
            setPendingLoadId(id);
            setShowOverwriteModal(true);
        } else {
            navigate(`/app?load=${id}`);
        }
    };

    const confirmLoad = () => {
        if (pendingLoadId) {
            navigate(`/app?load=${pendingLoadId}`);
        }
        setShowOverwriteModal(false);
        setPendingLoadId(null);
    };

    const cancelLoad = () => {
        setShowOverwriteModal(false);
        setPendingLoadId(null);
    };

    const filteredSequences = sequences.filter(s =>
        s.input_offer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.input_audience.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="library-overlay-backdrop" onClick={handleBackdropClick}>
            <div className="library-overlay-panel">
                <button className="library-modal-close" onClick={() => navigate('/app')} title="Close Library">
                    <X size={20} />
                </button>
                <div className="container library-scroll-area">
                    <div className="library-header">
                        <div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigate('/app')}
                                style={{ marginBottom: 'var(--sys-space-4)', paddingLeft: 0 }}
                            >
                                <ArrowLeft size={18} style={{ marginRight: '8px' }} />
                                Back to Dashboard
                            </Button>
                            <h1 className="text-h1">Templates</h1>
                            <p className="text-body-lg" style={{ color: 'var(--sys-color-text-secondary)' }}>
                                Manage your saved email sequences ({sequences.length})
                            </p>
                        </div>

                        <div className="library-search">
                            <Search className="search-icon" size={18} />
                            <input
                                type="text"
                                placeholder="Search by offer or audience..."
                                className="form-input search-input"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {loading ? (
                        <div className="workspace-empty">
                            <div className="spinner"></div>
                        </div>
                    ) : fetchError ? (
                        <ErrorDisplay
                            errorCode={fetchError?.error?.code || 'DB_FETCH_FAILED'}
                            customMessage={fetchError?.error?.message}
                            onRetry={loadSequences}
                        />
                    ) : filteredSequences.length === 0 ? (
                        searchTerm ? (
                            <div className="workspace-empty">
                                <h3 className="text-h3">No results for "{searchTerm}"</h3>
                                <p>Try a different keyword, or clear your search.</p>
                                <Button variant="ghost" size="sm" onClick={() => setSearchTerm('')} style={{ marginTop: 'var(--sys-space-4)' }}>
                                    Clear search
                                </Button>
                            </div>
                        ) : (
                            <div className="workspace-empty">
                                <h3 className="text-h3">No sequences yet</h3>
                                <p>Generate your first cold email sequence in the dashboard.</p>
                                <Button
                                    variant="primary"
                                    style={{ marginTop: 'var(--sys-space-4)' }}
                                    onClick={() => navigate('/app')}
                                >
                                    Go to Dashboard
                                </Button>
                            </div>
                        )
                    ) : (
                        <div className="library-grid">
                            {filteredSequences.map(seq => (
                                <div key={seq.id} className="library-card">
                                    <div className="library-card-header">
                                        <div className="library-card-tone">{seq.tone}</div>
                                        <div className="library-card-date">
                                            <Calendar size={14} />
                                            {new Date(seq.created_at).toLocaleDateString()}
                                        </div>
                                    </div>

                                    <h3 className="library-card-title">
                                        {seq.input_offer.length > 60
                                            ? seq.input_offer.slice(0, 57) + '…'
                                            : seq.input_offer}
                                    </h3>

                                    <div className="library-card-meta">
                                        <div className="meta-item">
                                            <UserIcon size={14} />
                                            <span>{seq.input_audience}</span>
                                        </div>
                                    </div>

                                    <div className="library-card-footer">
                                        <Button variant="ghost" size="sm" onClick={() => handleDelete(seq.id)} title="Delete sequence">
                                            <Trash2 size={16} />
                                        </Button>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                                            <Button
                                                variant="secondary"
                                                size="sm"
                                                onClick={() => handleOpenClick(seq.id)}
                                                title="Loads this sequence into your workspace"
                                            >
                                                <ArrowRight size={16} style={{ marginRight: '6px' }} />
                                                Reuse
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {showOverwriteModal && (
                    <div className="overwrite-modal-overlay">
                        <div className="overwrite-modal-card">
                            <AlertTriangle size={48} style={{ color: 'var(--sys-color-warning-text)', marginBottom: 'var(--sys-space-4)' }} />
                            <h2 className="text-h2">Replace current work?</h2>
                            <p>
                                This will replace your current workspace. This action cannot be undone.
                            </p>
                            <div className="overwrite-modal-actions">
                                <Button variant="ghost" onClick={cancelLoad}>
                                    Keep current work
                                </Button>
                                <Button variant="primary" onClick={confirmLoad}>
                                    Yes, open it
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
