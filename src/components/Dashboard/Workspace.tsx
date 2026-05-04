import { useState, useEffect } from 'react';
import EmailCard from './EmailCard';
import SkeletonCard from './SkeletonCard';
import ScopeIndicator from './ScopeIndicator';
import Button from '../Shared/Button';
import UndoToast from './UndoToast';
import { Copy, Save, Trash2, RotateCcw, Check as CheckIcon } from 'lucide-react';
import { useEmailStateStore } from '../../store/useEmailStateStore';
import ErrorDisplay from '../Shared/ErrorDisplay';

interface WorkspaceProps {
    emails: any[];
    onUpdateEmail: (id: string, updates: any) => void;
    onRewriteEmail: (id: string, scope: 'sentence' | 'paragraph' | 'email' | 'sequence', params: any, textRef?: string) => Promise<void>;
    onRewriteSequence: (params: any) => Promise<void>;
    onSaveSequence: () => void;
    onClear: () => void;
    onRetryEmail: (id: string) => void;
    onStartNew?: () => void;
    onRetryLoad?: () => void;
    onRetryGenerate?: () => void;
    isLoading: boolean;
    isLoadingFromLibrary: boolean;
    isSaving?: boolean;
    rewritingId?: string | null;
    loadedSequence?: { id: string; title: string } | null;
    isSaved?: boolean;
    statusMessage?: { type: 'success' | 'error'; text: string; code?: any } | null;
    readOnly?: boolean;
}

export default function Workspace({
    emails,
    onUpdateEmail,
    onSaveSequence,
    onClear,
    onRetryEmail,
    onRetryLoad,
    onRetryGenerate,
    isLoading: _isLoading,
    isLoadingFromLibrary,
    isSaving: _isSaving,
    rewritingId: _rewritingId,
    loadedSequence: _loadedSequence,
    isSaved: _isSaved,
    statusMessage,
    readOnly = false
}: WorkspaceProps) {
    const {
        activeMode,
        activeEmailId,
        rewriteSnapshot,
        undoRewrite,
        clearSnapshot,
        generationProgress,
        isProcessing,
        enterRewriteMode
    } = useEmailStateStore();

    const [isRevealing, setIsRevealing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [showCopyAllFeedback, setShowCopyAllFeedback] = useState(false);

    // Handle the transition sequence: Loading -> Success Message -> Staggered Reveal
    useEffect(() => {
        if (!isProcessing && emails.length > 0 && !isRevealing) {
            setShowSuccess(true);
            const timer = setTimeout(() => {
                setShowSuccess(false);
                setIsRevealing(true);
            }, 650); // 150ms fade out + 500ms success display
            return () => clearTimeout(timer);
        }

        if (emails.length === 0) {
            setIsRevealing(false);
            setShowSuccess(false);
        }
    }, [isProcessing, emails.length, isRevealing]);


    const handleCopyAll = () => {
        const fullText = emails.map(email => (
            `--- Email ${email.step} ---\nSubject: ${email.subject}\n\n${email.body}`
        )).join('\n\n');

        navigator.clipboard.writeText(fullText);
        setShowCopyAllFeedback(true);
        setTimeout(() => setShowCopyAllFeedback(false), 3000);
    };

    const handleClear = () => {
        // Removing confirm briefly to check if it's the source of the failure
        onClear();
    };

    const isSequenceRewriting = activeMode === 'rewriting' && activeEmailId === null;
    const hasUndoSnapshot = rewriteSnapshot !== null;

    // Phase 1: Generation Loading State
    if (isProcessing && emails.length === 0) {
        return (
            <div className="dashboard-workspace" style={{ alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div className="spinner spinner-lg" style={{ marginBottom: 'var(--sys-space-4)' }}></div>
                <div style={{ textAlign: 'center', marginBottom: 'var(--sys-space-8)' }}>
                    <h3 className="text-h3" style={{ marginBottom: 'var(--sys-space-1)' }}>
                        {generationProgress || 'Writing your sequence...'}
                    </h3>
                    <p className="helper-text">
                        {isLoadingFromLibrary
                            ? 'Fetching your data from the library.'
                            : generationProgress || 'MailMint is crafting 4 targeted emails for you. Usually takes 5-10 seconds.'}
                    </p>
                </div>

                <div className="email-list" style={{ width: '100%', maxWidth: '800px' }}>
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                </div>
            </div>
        );
    }

    if (statusMessage?.type === 'error') {
        return (
            <ErrorDisplay
                errorCode={statusMessage.code || 'UNKNOWN_ERROR'}
                customMessage={statusMessage.text}
                onRetry={statusMessage.code === 'DB_FETCH_FAILED' ? onRetryLoad : onRetryGenerate}
            />
        );
    }

    // Phase 2.1: Success Brief
    if (showSuccess) {
        return (
            <div className="dashboard-workspace" style={{ alignItems: 'center', justifyContent: 'center', height: '100%', animation: 'fadeSlideIn 0.3s ease-out' }}>
                <h3 className="text-h3">Your sequence is ready.</h3>
            </div>
        );
    }

    // Phase 6: Empty State
    if (emails.length === 0) {
        return (
            <div className="workspace-empty">
                <img 
                    src="/icon opacity 28px.svg" 
                    alt="MailMint" 
                    style={{ 
                        width: '28px', 
                        height: '28px', 
                        objectFit: 'contain', 
                        imageRendering: 'auto',
                        display: 'block',
                        marginBottom: 'var(--sys-space-4)' 
                    }} 
                />
                <h3 className="text-h3">No sequences yet</h3>
                <p style={{ maxWidth: '280px' }}>
                    Fill in the details above and click Generate to create your sequence.
                </p>
            </div>
        );
    }

    return (
        <div className="dashboard-workspace" style={{ pointerEvents: readOnly ? 'none' : 'auto' }}>
            <div className="workspace-header">
                <h2 className="text-h2">Email Sequence</h2>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => enterRewriteMode(null)}
                        disabled={activeMode !== 'idle'}
                        title="Rewrite all emails with adjusted parameters"
                    >
                        <RotateCcw size={16} style={{ marginRight: '6px' }} />
                        Rewrite All
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        id="clear-sequence-btn"
                        onClick={handleClear}
                        disabled={emails.length === 0 || isProcessing}
                        title="Clear all emails from the sequence"
                    >
                        <Trash2 size={16} style={{ marginRight: '6px' }} />
                        Clear
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleCopyAll}>
                        <Copy size={16} style={{ marginRight: '6px' }} />
                        Copy All
                    </Button>
                    <Button variant="primary" size="sm" onClick={onSaveSequence}>
                        <Save size={16} style={{ marginRight: '6px' }} />
                        Save to Template
                    </Button>
                </div>
            </div>

            {/* Global scope indicator for sequence-level rewrite */}
            {isSequenceRewriting && (
                <div style={{ marginBottom: 'var(--sys-space-4)' }}>
                    <ScopeIndicator mode="rewriting" isSequenceScope={true} />
                </div>
            )}

            <div className="email-list">
                {emails.map(email => (
                    <EmailCard
                        key={email.id}
                        email={email}
                        onUpdate={onUpdateEmail}
                        onRetry={onRetryEmail}
                    />
                ))}
            </div>

            {/* Global Undo Toast */}
            {hasUndoSnapshot && (
                <UndoToast
                    message="Rewrite applied successfully!"
                    onUndo={() => {
                        undoRewrite();
                    }}
                    onDismiss={() => {
                        clearSnapshot();
                    }}
                />
            )}

            {/* Copy All Feedback Toast */}
            {showCopyAllFeedback && (
                <div className="copy-all-toast">
                    <CheckIcon size={14} style={{ color: '#22C55E' }} />
                    <span>All emails copied to clipboard</span>
                </div>
            )}
        </div>
    );
}
