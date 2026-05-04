import { useEffect, useRef, useState, useCallback } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import AppShell from '../components/Layout/AppShell';
import InputForm from '../components/Dashboard/InputForm';
import Workspace from '../components/Dashboard/Workspace';
import Library from './Library';
import Profile from './Profile';
import DraftsModal from '../components/Dashboard/DraftsModal';
import { generateSequence, rewriteEmail } from '../services/deepseek';
import { saveSequence, getFullSequence } from '../services/db';
import { useAuthStore } from '../store/useAuthStore';
import { useEmailStateStore } from '../store/useEmailStateStore';

export default function Dashboard() {
    const [isLoadingFromLibrary, _setIsLoadingFromLibrary] = useState(false);
    const [isSaving, _setIsSaving] = useState(false);
    const [loadedSequence, setLoadedSequence] = useState<{ id: string; title: string } | null>(null);
    const [isSaved, setIsSaved] = useState(false);
    const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string; code?: any } | null>(null);
    const { user } = useAuthStore();
    const {
        emails,
        lastInput,
        setSequence,
        updateEmail,
        clearSequence,
        setProcessing,
        setGenerationProgress,
        activeMode,
        activeEmailId,
        snapshotBeforeRewrite
    } = useEmailStateStore();

    const [searchParams, _setSearchParams] = useSearchParams();
    const location = useLocation();

    const isLibraryOpen = location.pathname === '/library';
    const isProfileOpen = location.pathname === '/profile';
    const [isDraftsOpen, setIsDraftsOpen] = useState(false);

    const isDemoMode = false;

    const draftIdRef = useRef(crypto.randomUUID());
    const savedRef = useRef(false);
    const [_currentInput, setCurrentInput] = useState<any>(lastInput || {});

    // Draft save helper — creates/updates a single draft entry in localStorage
    const saveDraftToStorage = useCallback(() => {
        // Only save if there is generated content AND user hasn't saved to template
        if (emails.length === 0 || savedRef.current) return;

        const draftEntry = {
            id: draftIdRef.current,
            lastUpdated: Date.now(),
            content: {
                input: lastInput || {},
                emails: emails
            }
        };

        // Read existing drafts, replace or append this one
        let drafts: any[] = [];
        try {
            const existing = localStorage.getItem('mailmint_drafts');
            if (existing) drafts = JSON.parse(existing);
        } catch { /* ignore parse errors */ }

        const idx = drafts.findIndex((d: any) => d.id === draftEntry.id);
        if (idx !== -1) {
            drafts[idx] = draftEntry;
        } else {
            drafts.push(draftEntry);
        }

        localStorage.setItem('mailmint_drafts', JSON.stringify(drafts));
    }, [emails, lastInput]);

    // Save draft on browser close / tab close / refresh
    useEffect(() => {
        const handleBeforeUnload = () => {
            saveDraftToStorage();
        };
        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [saveDraftToStorage]);

    // Save draft on route change (component unmount or path change away from /app)
    useEffect(() => {
        return () => {
            // This runs on unmount (route change away from dashboard)
            if (emails.length > 0 && !savedRef.current) {
                const draftEntry = {
                    id: draftIdRef.current,
                    lastUpdated: Date.now(),
                    content: {
                        input: lastInput || {},
                        emails: emails
                    }
                };
                let drafts: any[] = [];
                try {
                    const existing = localStorage.getItem('mailmint_drafts');
                    if (existing) drafts = JSON.parse(existing);
                } catch { /* ignore */ }
                const idx = drafts.findIndex((d: any) => d.id === draftEntry.id);
                if (idx !== -1) {
                    drafts[idx] = draftEntry;
                } else {
                    drafts.push(draftEntry);
                }
                localStorage.setItem('mailmint_drafts', JSON.stringify(drafts));
            }
        };
    }, [emails, lastInput]);

    useEffect(() => {
        if (isDemoMode) return;
        const sequenceId = searchParams.get('load');
        if (sequenceId && user) {
            loadSavedSequence(sequenceId);
        }
    }, [searchParams, user, isDemoMode]);

    const loadSavedSequence = async (id: string) => {
        if (isDemoMode) return;
        setProcessing(true);
        setGenerationProgress("Loading from library...");

        try {
            const data = await getFullSequence(id);
            const lastInputData = {
                firstName: data.input_cta || '',
                product: data.input_benefit || '',
                audience: data.input_audience || '',
                offer: data.input_offer || '',
                tone: data.tone || 'professional'
            };
            setSequence(data.emails, lastInputData, data.id);
        } catch (error) {
            console.error('Failed to load sequence:', error);
            setStatusMessage({ type: 'error', text: 'Failed to load this sequence. Please try again.', code: 'DB_FETCH_FAILED' });
        } finally {
            setProcessing(false);
            setGenerationProgress(null);
        }
    };

    const handleGenerate = async (formData: any) => {
        if (isDemoMode) {
            setProcessing(true);
            setCurrentInput(formData);
            await new Promise(r => setTimeout(r, 2000));
            setProcessing(false);
            return;
        }

        setProcessing(true);
        setGenerationProgress("Starting generation...");
        setLoadedSequence(null);
        setIsSaved(false);
        savedRef.current = false;
        draftIdRef.current = crypto.randomUUID();
        setStatusMessage(null);

        try {
            const newEmails = await generateSequence(formData, (msg) => {
                setGenerationProgress(msg);
            });
            setSequence(newEmails, formData);
            setGenerationProgress(null);
        } catch (error: any) {
            console.error('Generation failed:', error);
            setStatusMessage({ type: 'error', text: error?.message || 'Failed to generate sequence.', code: 'AI_FAILED' });
        } finally {
            setProcessing(false);
            setGenerationProgress(null);
        }
    };

    const handleUpdateEmail = (id: string, updates: any) => {
        updateEmail(id, updates);
    };

    const handleRewriteEmail = async (id: string, scope: string, params: any, textRef?: string) => {
        if (isDemoMode) {
            setProcessing(true);
            await new Promise(r => setTimeout(r, 1500));
            setProcessing(false);
            return;
        }

        const emailToRewrite = emails.find(e => e.id === id);
        if (!emailToRewrite && scope !== 'sequence') return;

        setProcessing(true);
        setStatusMessage(null);
        snapshotBeforeRewrite(scope === 'sequence' ? null : id);

        try {
            if (scope === 'sequence') {
                const newSequence = await generateSequence({ ...lastInput, ...params }, (msg) => {
                    setGenerationProgress(msg);
                });
                setSequence(newSequence, { ...lastInput, ...params });
            } else {
                const newBody = await rewriteEmail(id, emailToRewrite!.body, { scope, params, textRef });

                const badgeParts = [];
                if (params.tone) badgeParts.push(params.tone.charAt(0).toUpperCase() + params.tone.slice(1));
                if (params.length && params.length !== 'normal') badgeParts.push(params.length.charAt(0).toUpperCase() + params.length.slice(1));
                if (params.clarity && params.clarity !== 'normal') badgeParts.push(params.clarity.charAt(0).toUpperCase() + params.clarity.slice(1));

                updateEmail(id, { body: newBody, _rewriteBadge: badgeParts.join(' • ') || 'Refined' });
            }
        } catch (error: any) {
            console.error('Rewrite failed:', error);
            const errorCode = error?.error?.code || 'AI_FAILED';
            setStatusMessage({ type: 'error', text: error?.error?.message || 'Failed to rewrite email.', code: errorCode });
        } finally {
            setProcessing(false);
            setGenerationProgress(null);
        }
    };

    const handleSaveSequence = async () => {
        if (emails.length === 0 || !user || !lastInput) return;

        try {
            await saveSequence(user.id, lastInput, emails);
            alert('Sequence saved to your library!');

            // Mark as saved so draft won't be recreated on exit
            savedRef.current = true;

            // Remove the current draft from storage
            try {
                const existing = localStorage.getItem('mailmint_drafts');
                if (existing) {
                    const drafts = JSON.parse(existing).filter((d: any) => d.id !== draftIdRef.current);
                    localStorage.setItem('mailmint_drafts', JSON.stringify(drafts));
                }
            } catch { /* ignore */ }

            draftIdRef.current = crypto.randomUUID();
            setCurrentInput({});
            clearSequence();
        } catch (error: any) {
            console.error('Save failed:', error);
            alert('Failed to save. Please try again.');
        }
    };

    return (
        <AppShell onDraftsClick={() => setIsDraftsOpen(true)}>
            <div className={`container ${isLibraryOpen || isProfileOpen || isDraftsOpen ? 'dashboard-blurred' : ''}`}>
                <div className="dashboard-grid">
                    <InputForm
                        onGenerate={handleGenerate}
                        onSubmitRewrite={(params) => handleRewriteEmail('', 'sequence', params)}
                        onInputChange={(data) => setCurrentInput(data)}
                        isLoading={activeMode === 'idle' && !!emails.length && false}
                        initialData={lastInput}
                    />
                    <Workspace
                        emails={emails}
                        onUpdateEmail={handleUpdateEmail}
                        onRewriteEmail={handleRewriteEmail}
                        onRewriteSequence={(params) => handleRewriteEmail('', 'sequence', params)}
                        onSaveSequence={handleSaveSequence}
                        onClear={clearSequence}
                        onRetryEmail={(_id) => {
                            // Logic for retry could go here
                        }}
                        onRetryGenerate={() => {
                            if (lastInput) handleGenerate(lastInput);
                        }}
                        isLoading={activeMode === 'idle' && emails.length === 0 && false}
                        isLoadingFromLibrary={isLoadingFromLibrary}
                        isSaving={isSaving}
                        rewritingId={activeEmailId}
                        loadedSequence={loadedSequence}
                        isSaved={isSaved}
                        statusMessage={statusMessage}
                    />
                </div>
            </div>
            {isLibraryOpen && <Library />}
            {isDraftsOpen && (
                <DraftsModal
                    onClose={() => setIsDraftsOpen(false)}
                    onLoadDraft={(draft) => {
                        draftIdRef.current = draft.id;
                        if (draft.content) {
                            const restoredInput = draft.content.input || {};
                            setCurrentInput(restoredInput);
                            if (draft.content.emails && draft.content.emails.length > 0) {
                                setSequence(draft.content.emails, restoredInput);
                            } else {
                                setSequence([], restoredInput);
                            }
                        }
                        setIsDraftsOpen(false);
                    }}
                />
            )}
            {isProfileOpen && <Profile />}
        </AppShell>
    );
}