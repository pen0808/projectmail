import { AlertCircle, RefreshCw, XCircle } from 'lucide-react';
import Button from './Button';
import { type ErrorCode, ERROR_MESSAGES } from '../../lib/errors';

interface ErrorDisplayProps {
    errorCode: ErrorCode;
    customMessage?: string;
    onRetry?: () => void;
    onDismiss?: () => void;
    variant?: 'inline' | 'panel';
}

export default function ErrorDisplay({ errorCode, customMessage, onRetry, onDismiss, variant = 'panel' }: ErrorDisplayProps) {
    const message = customMessage || ERROR_MESSAGES[errorCode] || ERROR_MESSAGES['UNKNOWN_ERROR'];
    
    if (variant === 'inline') {
        return (
            <div className="inline-status-error" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', background: 'var(--sys-color-danger-bg)', borderRadius: 'var(--sys-radius-md)', color: 'var(--sys-color-danger-text)' }}>
                <AlertCircle size={18} />
                <span style={{ flex: 1, fontSize: 'var(--sys-type-ui-font-size)', fontWeight: 500 }}>{message}</span>
                {onRetry && (
                    <Button variant="ghost" size="sm" onClick={onRetry} style={{ padding: '4px 8px', height: 'auto', background: 'rgba(255,255,255,0.2)' }}>
                        Retry
                    </Button>
                )}
                {onDismiss && (
                    <button onClick={onDismiss} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'inherit', display: 'flex', padding: '4px' }} aria-label="Dismiss">
                        <XCircle size={18} />
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="panel-container" role="alert">
            <div className="panel-content workspace-empty" style={{ padding: 'var(--sys-space-8)' }}>
                <AlertCircle size={48} style={{ marginBottom: 'var(--sys-space-4)', color: 'var(--sys-color-danger-text)' }} />
                <h3 className="text-h3" style={{ marginBottom: 'var(--sys-space-2)' }}>An issue occurred</h3>
                <p style={{ color: 'var(--sys-color-text-muted)', marginBottom: onRetry ? 'var(--sys-space-6)' : 0 }}>{message}</p>
                {onRetry && (
                    <Button variant="secondary" onClick={onRetry}>
                        <RefreshCw size={16} style={{ marginRight: '8px' }} />
                        Try Again
                    </Button>
                )}
            </div>
        </div>
    );
}
