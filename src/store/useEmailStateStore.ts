import { create } from 'zustand';

export interface SharedActionSchema {
    email_id?: string;
    timestamp: number;
}

export interface EditAction extends SharedActionSchema {
    action_type: 'edit';
    field: 'subject' | 'body';
    previous_value: string;
    new_value: string;
}

export interface EmailState {
    id: string;
    step: number;
    type: 'intro' | 'follow_up' | 'value' | 'breakup';
    subject: string;
    body: string;
    last_modified: number;
    version: number;
    history: EditAction[];
    _rewriteBadge?: string | null;
    _rewriteError?: string | null;
}

export type ActiveMode = 'idle' | 'editing' | 'rewriting';

export interface RewriteSnapshot {
    id: string;
    subject: string;
    body: string;
}

interface EmailStateStore {
    emails: EmailState[];
    lastInput: any | null;
    activeSequenceId: string | null;

    // Mode management
    activeMode: ActiveMode;
    activeEmailId: string | null;   // null when idle or during sequence-level rewrite
    rewriteSnapshot: RewriteSnapshot[] | null; // array to support sequence-level undo
    isProcessing: boolean;

    // Actions
    setSequence: (emails: any[], input: any, sequenceId?: string) => void;
    updateEmail: (id: string, updates: Partial<EmailState>, isUndo?: boolean) => void;
    undoEmailEdit: (id: string, field: 'subject' | 'body') => void;
    clearSequence: () => void;
    setProcessing: (isProcessing: boolean) => void;
    setGenerationProgress: (progress: string | null) => void;
    generationProgress: string | null;

    // Mode actions
    enterEditMode: (emailId: string) => void;
    enterRewriteMode: (emailId: string | null) => void;
    exitMode: (preserveSnapshot?: boolean) => void;

    // Rewrite snapshot actions
    snapshotBeforeRewrite: (emailId: string | null) => void;
    undoRewrite: () => void;
    clearSnapshot: () => void;

    // Guard helpers
    canEdit: (emailId: string) => boolean;
    canRewrite: (emailId: string) => boolean;
}

export const useEmailStateStore = create<EmailStateStore>()(
    (set, get) => ({
        emails: [],
        lastInput: null,
        activeSequenceId: null,

        // Mode management state
        activeMode: 'idle' as ActiveMode,
        activeEmailId: null,
        rewriteSnapshot: null,
        isProcessing: false,
        generationProgress: null,

        setSequence: (emailsData: any[], input: any, sequenceId?: string) => {
            const mappedEmails: EmailState[] = emailsData.map(e => ({
                ...e,
                id: e.id || crypto.randomUUID(),
                type: e.type || (e.step === 1 ? 'intro' : e.step === 2 ? 'follow_up' : e.step === 3 ? 'value' : 'breakup'),
                last_modified: Date.now(),
                version: 1,
                history: []
            }));

            set({ 
                emails: mappedEmails, 
                lastInput: input, 
                activeSequenceId: sequenceId || null,
                activeMode: 'idle',
                activeEmailId: null,
                isProcessing: false,
                generationProgress: null,
                rewriteSnapshot: null
            });
        },

        updateEmail: (id, updates, isUndo = false) => {
            set((state) => {
                const emailIndex = state.emails.findIndex(e => e.id === id);
                if (emailIndex === -1) return state;

                const currentEmail = state.emails[emailIndex];
                const historyUpdate = [...currentEmail.history];

                // If it's a standard edit and either subject or body changed, log to history
                if (!isUndo && (updates.body !== undefined || updates.subject !== undefined)) {
                    if (updates.body !== undefined && updates.body !== currentEmail.body) {
                        historyUpdate.push({
                            action_type: 'edit',
                            email_id: id,
                            timestamp: Date.now(),
                            field: 'body',
                            previous_value: currentEmail.body,
                            new_value: updates.body
                        });
                    }
                    if (updates.subject !== undefined && updates.subject !== currentEmail.subject) {
                        historyUpdate.push({
                            action_type: 'edit',
                            email_id: id,
                            timestamp: Date.now(),
                            field: 'subject',
                            previous_value: currentEmail.subject,
                            new_value: updates.subject
                        });
                    }
                }

                const newEmails = [...state.emails];
                newEmails[emailIndex] = {
                    ...currentEmail,
                    ...updates,
                    history: historyUpdate,
                    last_modified: Date.now(),
                    version: currentEmail.version + (isUndo ? 0 : 1)
                };

                return { emails: newEmails };
            });
        },

        undoEmailEdit: (id, field) => {
            set((state) => {
                const emailIndex = state.emails.findIndex(e => e.id === id);
                if (emailIndex === -1) return state;

                const currentEmail = state.emails[emailIndex];
                const history = [...currentEmail.history];
                
                // Find the most recent edit action for this field
                for (let i = history.length - 1; i >= 0; i--) {
                    if (history[i].field === field) {
                        const targetState = history[i].previous_value;
                        // Remove this state and all states after it for this field (basic pop)
                        // To keep it simple, we just splice out this one. 
                        history.splice(i, 1);
                        
                        const newEmails = [...state.emails];
                        newEmails[emailIndex] = {
                            ...currentEmail,
                            [field]: targetState,
                            history: history,
                            last_modified: Date.now()
                        };
                        return { emails: newEmails };
                    }
                }
                return state;
            });
        },

        clearSequence: () => set({ 
            emails: [], 
            lastInput: null, 
            activeSequenceId: null,
            activeMode: 'idle',
            activeEmailId: null,
            rewriteSnapshot: null,
            isProcessing: false
        }),

        setProcessing: (isProcessing: boolean) => set({ isProcessing }),

        setGenerationProgress: (generationProgress: string | null) => set({ generationProgress }),

        // ─── Mode Actions ───

        enterEditMode: (emailId: string) => {
            const state = get();
            if (state.activeMode === 'rewriting') return; // Guard: can't enter edit while rewriting
            set({ activeMode: 'editing', activeEmailId: emailId });
        },

        enterRewriteMode: (emailId: string | null) => {
            const state = get();
            if (state.activeMode === 'editing') return; // Guard: can't rewrite while editing
            set({ activeMode: 'rewriting', activeEmailId: emailId });
        },

        exitMode: (preserveSnapshot = true) => {
            if (preserveSnapshot) {
                set({ activeMode: 'idle', activeEmailId: null });
            } else {
                set({ activeMode: 'idle', activeEmailId: null, rewriteSnapshot: null });
            }
        },

        // ─── Rewrite Snapshot Actions ───

        snapshotBeforeRewrite: (emailId: string | null) => {
            const state = get();
            if (emailId) {
                // Single email snapshot
                const email = state.emails.find(e => e.id === emailId);
                if (email) {
                    set({ rewriteSnapshot: [{ id: email.id, subject: email.subject, body: email.body }] });
                }
            } else {
                // Sequence-level snapshot (all emails)
                const snapshots = state.emails.map(e => ({ id: e.id, subject: e.subject, body: e.body }));
                set({ rewriteSnapshot: snapshots });
            }
        },

        undoRewrite: () => {
            const state = get();
            if (!state.rewriteSnapshot || state.rewriteSnapshot.length === 0) return;

            set((prev) => {
                const newEmails = [...prev.emails];
                for (const snap of prev.rewriteSnapshot || []) {
                    const idx = newEmails.findIndex(e => e.id === snap.id);
                    if (idx !== -1) {
                        newEmails[idx] = {
                            ...newEmails[idx],
                            subject: snap.subject,
                            body: snap.body,
                            _rewriteBadge: null,
                            _rewriteError: null,
                            last_modified: Date.now()
                        };
                    }
                }
                return { emails: newEmails, rewriteSnapshot: null };
            });
        },

        clearSnapshot: () => {
            set({ rewriteSnapshot: null });
        },

        // ─── Guard Helpers ───

        canEdit: (emailId: string) => {
            const state = get();
            if (state.activeMode === 'rewriting') return false;
            if (state.activeMode === 'editing' && state.activeEmailId !== emailId) return false;
            return true;
        },

        canRewrite: (emailId: string) => {
            const state = get();
            if (state.activeMode === 'editing') return false;
            if (state.activeMode === 'rewriting' && state.activeEmailId !== null && state.activeEmailId !== emailId) return false;
            return true;
        },
    })
);
