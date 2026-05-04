import { useState, useEffect, useCallback } from 'react';
import { Undo2, X } from 'lucide-react';

interface UndoToastProps {
    message: string;
    duration?: number;       // ms before auto-dismiss (default 8000)
    onUndo: () => void;
    onDismiss: () => void;
}

export default function UndoToast({ message, duration = 10000, onUndo, onDismiss }: UndoToastProps) {
    const [progress, setProgress] = useState(100);
    const [isExiting, setIsExiting] = useState(false);

    const handleDismiss = useCallback(() => {
        setIsExiting(true);
        setTimeout(() => onDismiss(), 300);
    }, [onDismiss]);

    const handleUndo = useCallback(() => {
        onUndo();
        setIsExiting(true);
        setTimeout(() => onDismiss(), 300);
    }, [onUndo, onDismiss]);

    // Countdown timer
    useEffect(() => {
        const interval = 50; // update every 50ms for smooth animation
        const step = (interval / duration) * 100;
        
        const timer = setInterval(() => {
            setProgress(prev => {
                const next = prev - step;
                if (next <= 0) {
                    clearInterval(timer);
                    handleDismiss();
                    return 0;
                }
                return next;
            });
        }, interval);

        return () => clearInterval(timer);
    }, [duration, handleDismiss]);

    return (
        <div 
            className={`undo-toast ${isExiting ? 'undo-toast--exiting' : ''}`}
            role="alert"
            aria-live="polite"
        >
            <div className="undo-toast__content">
                <span className="undo-toast__message">{message}</span>
                <div className="undo-toast__actions">
                    <button 
                        className="undo-toast__undo-btn"
                        onClick={handleUndo}
                    >
                        <Undo2 size={14} />
                        Undo
                    </button>
                    <button 
                        className="undo-toast__close-btn"
                        onClick={handleDismiss}
                        aria-label="Dismiss"
                    >
                        <X size={14} />
                    </button>
                </div>
            </div>
            <div className="undo-toast__progress">
                <div 
                    className="undo-toast__progress-bar"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
