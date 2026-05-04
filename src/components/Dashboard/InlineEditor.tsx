import { useRef, useEffect, useState, type KeyboardEvent } from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface InlineEditorProps {
    value: string;
    onChange: (value: string) => void;
    onUndo?: () => void;
    placeholder?: string;
    maxLength?: number;
    requireTags?: string[];
    minRows?: number;
}

export default function InlineEditor({
    value,
    onChange,
    onUndo,
    placeholder,
    maxLength = 2000,
    requireTags = [],
    minRows = 3
}: InlineEditorProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [warning, setWarning] = useState<string | null>(null);

    // Auto-resize logic
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'; // Reset height
            textareaRef.current.style.height = `${Math.max(
                textareaRef.current.scrollHeight,
                minRows * 24 // 24px per row approx
            )}px`;
        }
    }, [value, minRows]);

    // Validation logic (Soft Warnings)
    useEffect(() => {
        let newWarning = null;
        if (value.length > maxLength) {
            newWarning = `Text exceeds recommended length (${value.length}/${maxLength})`;
        } else if (requireTags.length > 0) {
            const missingTags = requireTags.filter(tag => !value.includes(tag));
            if (missingTags.length > 0) {
                newWarning = `Missing required tags: ${missingTags.join(', ')}`;
            }
        }
        setWarning(newWarning);
    }, [value, maxLength, requireTags]);

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        // Intercept Ctrl+Z or Cmd+Z for explicitly managed Undo
        if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
            if (onUndo) {
                e.preventDefault();
                onUndo();
            }
        }
    };

    return (
        <div className="inline-editor-wrapper" style={{ position: 'relative', width: '100%' }}>
            <textarea
                ref={textareaRef}
                className={`inline-textarea ${warning ? 'has-warning' : ''}`}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                style={{
                    width: '100%',
                    padding: '8px',
                    border: warning ? '1px solid var(--sys-color-warning)' : '1px solid transparent',
                    borderRadius: '8px',
                    resize: 'none',
                    overflow: 'hidden',
                    backgroundColor: 'transparent',
                    fontFamily: 'inherit',
                    fontSize: 'inherit',
                    lineHeight: '1.5',
                    transition: 'border-color 0.2s ease',
                    outline: 'none'
                }}
            />
            
            <div 
                className="editor-footer" 
                style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginTop: '4px',
                    fontSize: '12px',
                    color: 'var(--sys-color-text-muting, #6c757d)'
                }}
            >
                <div className="editor-status" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {warning ? (
                        <span style={{ color: 'var(--sys-color-warning, #d97706)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <AlertCircle size={14} />
                            {warning}
                        </span>
                    ) : (
                        <span style={{ opacity: 0.7 }}>Editing Mode</span>
                    )}
                </div>
                
                <div className="editor-metrics" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {onUndo && (
                        <button 
                            onClick={onUndo}
                            style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '4px', 
                                background: 'none', 
                                border: 'none', 
                                color: 'inherit',
                                cursor: 'pointer',
                                padding: '2px 4px',
                                borderRadius: '4px'
                            }}
                            title="Undo (Ctrl+Z)"
                        >
                            <RotateCcw size={12} /> Undo
                        </button>
                    )}
                    <span className={value.length > maxLength ? 'error-text' : ''}>
                        {value.length} / {maxLength}
                    </span>
                </div>
            </div>
        </div>
    );
}
