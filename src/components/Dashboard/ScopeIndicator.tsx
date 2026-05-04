import { Edit2, RotateCcw, Layers, X } from 'lucide-react';
import { useEmailStateStore, type ActiveMode } from '../../store/useEmailStateStore';

interface ScopeIndicatorProps {
    mode: ActiveMode;
    emailStep?: number;
    isSequenceScope?: boolean;
}

export default function ScopeIndicator({ mode, emailStep, isSequenceScope }: ScopeIndicatorProps) {
    const exitMode = useEmailStateStore(state => state.exitMode);

    if (mode === 'idle') return null;

    const isEditing = mode === 'editing';
    const isRewriting = mode === 'rewriting';

    let icon = null;
    let label = '';

    if (isEditing && emailStep) {
        icon = <Edit2 size={13} />;
        label = `Editing Email ${emailStep}`;
    } else if (isRewriting && isSequenceScope) {
        icon = <Layers size={13} />;
        label = 'Rewriting Entire Sequence';
    } else if (isRewriting && emailStep) {
        icon = <RotateCcw size={13} />;
        label = `Rewriting Email ${emailStep}`;
    } else {
        return null;
    }

    return (
        <div className={`scope-indicator scope-indicator--${mode}`}>
            {icon}
            <span>{label}</span>
            <button
                onClick={() => exitMode(false)}
                className="scope-indicator__cancel"
                title="Cancel"
                aria-label="Cancel"
            >
                <X size={14} />
            </button>
        </div>
    );
}
