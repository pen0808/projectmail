import { useState, useEffect, useRef } from 'react';
import { Copy, Check, RotateCcw, Edit2, Save, AlertTriangle, RefreshCw } from 'lucide-react';
import Button from '../Shared/Button';
import InlineEditor from './InlineEditor';
import ScopeIndicator from './ScopeIndicator';
import { useEmailStateStore } from '../../store/useEmailStateStore';

interface EmailCardProps {
    email: {
        id: string;
        step: number;
        subject: string;
        body: string;
        _rewriteBadge?: string | null;
        _rewriteError?: string | null;
    };
    onUpdate: (id: string, updates: any) => void;
    onRetry: (id: string) => void;
}

export default function EmailCard({ email, onUpdate, onRetry }: EmailCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedBody, setEditedBody] = useState(email.body);
    const [copySuccess, setCopySuccess] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [flashSuccess, setFlashSuccess] = useState(false);
    const prevVersionRef = useRef(email.body);

    // Store connections
    const { 
        activeMode, 
        activeEmailId,
        isProcessing,
        enterEditMode, 
        enterRewriteMode, 
        exitMode,
        undoEmailEdit,
        canEdit,
        canRewrite,
        clearSnapshot
    } = useEmailStateStore();

    const timerRef = useRef<any>(null);

    // Derived state
    const isThisCardActive = activeEmailId === email.id;
    const isSequenceRewriting = activeMode === 'rewriting' && activeEmailId === null;
    
    // An email card is visually "disabled" if editing or rewriting is happening on ANOTHER card
    // Note: During a sequence rewrite, ALL cards are active targets, so none are 'disabled by another'
    const isDisabledByOtherCard = 
        (activeMode === 'editing' && !isThisCardActive && activeEmailId !== null) ||
        (activeMode === 'rewriting' && !isThisCardActive && activeEmailId !== null);

    // True only if THIS card explicitly is rewriting, or ALL cards are rewriting (sequence)
    const isCurrentlyRewriting = isProcessing && (isThisCardActive || isSequenceRewriting);

    const editDisabled = !canEdit(email.id);
    const rewriteDisabled = !canRewrite(email.id);

    useEffect(() => {
        setEditedBody(email.body);
        
        // Trigger success highlight ONLY after rewrite completes
        // This happens when: body changed + rewriteBadge exists + we aren't editing
        const didRewrite = prevVersionRef.current !== email.body && email._rewriteBadge && !isEditing;
        if (didRewrite && activeMode !== 'editing') {
            setFlashSuccess(true);
            setTimeout(() => setFlashSuccess(false), 2000);
        }
        prevVersionRef.current = email.body;
    }, [email.body, isEditing, activeMode, email._rewriteBadge]);

    // Sync local editing state with store mode
    useEffect(() => {
        if (activeMode !== 'editing' || activeEmailId !== email.id) {
            setIsEditing(false);
        }
    }, [activeMode, activeEmailId, email.id]);

    const handleCopy = () => {
        const text = `Subject: ${email.subject}\n\n${email.body}`;
        navigator.clipboard.writeText(text);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 1800);
    };

    const handleEnterEdit = () => {
        if (editDisabled) return;
        enterEditMode(email.id);
        setIsEditing(true);
        clearSnapshot(); // Wipe rewrite snapshots if we start editing
    };

    const handleSave = () => {
        setSaveStatus('saving');
        onUpdate(email.id, { body: editedBody });
        setTimeout(() => {
            setSaveStatus('saved');
            setTimeout(() => setSaveStatus('idle'), 2000);
        }, 500);
        setIsEditing(false);
        exitMode();
    };

    const handleAutoSave = (newBody: string) => {
        setEditedBody(newBody);
        if (timerRef.current) clearTimeout(timerRef.current);

        timerRef.current = setTimeout(() => {
            onUpdate(email.id, { body: newBody });
            setSaveStatus('saved');
            setTimeout(() => setSaveStatus('idle'), 2000);
        }, 1500);
    };

    const handleEnterRewrite = () => {
        if (rewriteDisabled) return;
        enterRewriteMode(email.id);
        clearSnapshot();
    };

    // Compute card CSS classes - only highlight when actively processing rewrite
    // NOT when just in rewrite mode (user haven't triggered action yet)
    const cardClasses = [
        'email-card',
        isEditing ? 'editing' : '',
        isCurrentlyRewriting ? 'rewriting' : '',
        isDisabledByOtherCard ? 'disabled' : '',
        flashSuccess ? 'flash-success' : ''
    ].filter(Boolean).join(' ');

    // Helper to render body with personalization chips
    const renderBodyWithChips = (text: string) => {
        const parts = text.split(/(\{\{[^}]+\}\})/g);
        return parts.map((part, i) => {
            if (part.startsWith('{{') && part.endsWith('}}')) {
                return <span key={i} className="personalization-chip">{part}</span>;
            }
            return part;
        });
    };

    return (
        <div 
            className={cardClasses}
            data-email-id={email.id}
            style={{ position: 'relative', animation: 'cardEnter 300ms ease-out forwards' }}
        >
            {/* Rewrite spinner overlay */}
            {isCurrentlyRewriting && (
                <div className="email-card__spinner-overlay">
                    <div className="spinner spinner-lg"></div>
                </div>
            )}

            {/* Scope indicator (only shown if THIS specific card was targeted, not full sequence) */}
            {isThisCardActive && (activeMode === 'editing' || activeMode === 'rewriting') && (
                <ScopeIndicator 
                    mode={activeMode} 
                    emailStep={email.step} 
                />
            )}

            <div className="email-card-header">
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span className="step-badge">Email {email.step}</span>
                    {email._rewriteBadge && (
                        <div style={{ display: 'flex', gap: '4px' }}>
                            {email._rewriteBadge.split(' • ').map((label, idx) => (
                                <span key={idx} className="rewrite-badge">
                                    {label}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {saveStatus === 'saved' && <span className="copy-feedback"><Check size={14} /> Saved</span>}
                    {saveStatus === 'saving' && <span className="copy-feedback">Saving...</span>}
                </div>
            </div>

            <div className="email-subject">
                <div className="subject-chip active">
                    {email.subject}
                </div>
            </div>

            <div className="email-body">
                {isEditing ? (
                    <InlineEditor
                        value={editedBody}
                        onChange={handleAutoSave}
                        onUndo={() => {
                            undoEmailEdit(email.id, 'body');
                            const storeEmail = useEmailStateStore.getState().emails.find(e => e.id === email.id);
                            if (storeEmail) setEditedBody(storeEmail.body);
                        }}
                        placeholder="Type your email body here..."
                        requireTags={['{', '}']}
                        minRows={8}
                    />
                ) : (
                    <div 
                        onClick={() => !isDisabledByOtherCard && handleEnterEdit()}
                        style={{ cursor: isDisabledByOtherCard ? 'not-allowed' : 'text' }}
                    >
                        {renderBodyWithChips(email.body)}
                    </div>
                )}
            </div>

            {/* Inline error with retry */}
            {email._rewriteError && (
                <div className="rewrite-error">
                    <div className="rewrite-error__content">
                        <AlertTriangle size={16} />
                        <span>{email._rewriteError}</span>
                    </div>
                    <button className="rewrite-error__retry" onClick={() => onRetry(email.id)}>
                        <RefreshCw size={14} />
                        Retry
                    </button>
                </div>
            )}

            <div className="email-card-footer">
                <Button
                    variant="ghost"
                    size="sm"
                    className="scope-selector-btn"
                    onClick={handleEnterRewrite}
                    title="Rewrite Options in Sidebar"
                    disabled={isCurrentlyRewriting || isEditing || rewriteDisabled}
                >
                    <RotateCcw size={16} style={{ marginRight: '6px' }} />
                    Rewrite...
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                >
                    {copySuccess ? (
                        <span className="copy-feedback"><Check size={16} /> Copied</span>
                    ) : (
                        <>
                            <Copy size={16} style={{ marginRight: '6px' }} />
                            Copy
                        </>
                    )}
                </Button>

                {isEditing ? (
                    <Button variant="primary" size="sm" onClick={handleSave}>
                        <Save size={16} style={{ marginRight: '6px' }} />
                        Done
                    </Button>
                ) : (
                    <Button 
                        variant="secondary" 
                        size="sm" 
                        onClick={handleEnterEdit}
                        disabled={editDisabled}
                    >
                        <Edit2 size={16} style={{ marginRight: '6px' }} />
                        Edit
                    </Button>
                )}
            </div>
        </div>
    );
}
