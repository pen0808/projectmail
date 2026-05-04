import React, { useState, useEffect } from 'react';
import Button from '../Shared/Button';
import { Sparkles, AlertCircle, CheckCircle, RotateCcw, Layers } from 'lucide-react';
import { useEmailStateStore } from '../../store/useEmailStateStore';

interface InputFormProps {
    onGenerate: (data: any) => void;
    onSubmitRewrite?: (params: any) => void;
    isLoading: boolean;
    onInputEdit?: () => void;
    onInputChange?: (data: any) => void;
    initialData?: { firstName?: string; product?: string; audience?: string; offer?: string; tone?: string } | null;
    disabled?: boolean;
}

const VAGUE_PHRASES = [
    'i help businesses grow',
    'help business grow',
    'i help companies',
    'help companies',
    'i help people',
    'help people',
    'i help clients',
    'help clients',
    'i help you',
    'help you',
    'grow your business',
    'grow your company',
    'improve your business',
    'improve your company',
    'better results',
    'make money',
    'increase revenue',
    'grow your sales',
    'get more customers',
    'more customers',
    'boost business',
    'improve results',
    'best service',
    'great product',
    'amazing product',
    'awesome service',
    'quality service',
    'professional service',
    'good service',
    'my product',
    'my service',
    'our product',
    'our service',
    'this product',
    'this service',
    'marketing',
    'business solution',
    'business solutions',
    'consulting services',
    'general services',
    'stuff',
    'things',
];

function isVague(value: string, isNameField: boolean = false): boolean {
    const trimmed = value.trim();
    if (!trimmed) return false;

    // Names only need a basic length check
    if (isNameField) return trimmed.length < 2;

    // Content fields need more substance - relaxed from 3 to 2 words
    const words = trimmed.split(/\s+/).filter(w => w.length > 0);
    if (words.length < 2) return true;

    const lower = trimmed.toLowerCase();
    // Only flag if the entire input is exactly a vague phrase
    return VAGUE_PHRASES.some(phrase => lower === phrase);
}

function sanitizeInput(str: string): string {
    return str.replace(/<[^>]*>?/gm, '').trim();
}

export default function InputForm({ onGenerate, onSubmitRewrite, isLoading, onInputEdit, onInputChange, initialData }: InputFormProps) {
    const { activeMode, activeEmailId, isProcessing, emails } = useEmailStateStore();
    const isRewriting = activeMode === 'rewriting';
    const isEditing = activeMode === 'editing';
    const isSequenceScope = isRewriting && activeEmailId === null;
    const activeEmail = emails.find(e => e.id === activeEmailId);

    const [rewriteData, setRewriteData] = useState({ length: '', clarity: '' });

    const [formData, setFormData] = useState({
        firstName: '',
        product: '',
        audience: '',
        offer: '',
        tone: ''
    });

    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (initialData) {
            setFormData({
                firstName: initialData.firstName || '',
                product: initialData.product || '',
                audience: initialData.audience || '',
                offer: initialData.offer || '',
                tone: initialData.tone || ''
            });
            setTouched({});
            setErrors({});
        }
    }, [initialData]);

    const tones = ['professional', 'casual', 'bold', 'consultative'];

    const charLimits = {
        firstName: 50,
        product: 200,
        audience: 200,
        offer: 400,
    };

    const helpers = {
        firstName: 'Used in email opening',
        product: 'What it is + who it’s for',
        audience: 'Who you are targeting',
        offer: 'Clear result you provide',
    };

    const toneDescriptions = {
        professional: 'Formal, trust-building',
        casual: 'Conversational, approachable',
        bold: 'Direct, high urgency',
        consultative: 'Advisory, problem-first'
    };

    const validateField = (name: string, value: string): string => {
        if (!value.trim()) {
            switch (name) {
                case 'firstName': return 'Please enter your first name';
                case 'product': return 'Describe what you offer clearly (e.g. Email automation tool for SaaS teams)';
                case 'audience': return 'Be specific: who exactly is your audience? (e.g. SaaS founders in Europe)';
                case 'offer': return 'What is the specific value you provide? (e.g. 20% increase in lead response rate)';
                case 'tone': return 'Please select a tone for your email sequence';
                default: return 'This field is required';
            }
        }

        if (name !== 'firstName' && name !== 'tone' && isVague(value)) {
            switch (name) {
                case 'product': return 'Add what it does and who it’s for';
                case 'audience': return 'Be specific about who you target';
                case 'offer': return 'State a clear result or outcome';
                default: return 'Add more specific details';
            }
        }
        return '';
    };

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};
        ['firstName', 'product', 'audience', 'offer', 'tone'].forEach(field => {
            const error = validateField(field, formData[field as keyof typeof formData]);
            if (error) newErrors[field] = error;
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const isValid = (): boolean => {
        return ['firstName', 'product', 'audience', 'offer'].every(field => {
            const value = formData[field as keyof typeof formData];
            return value.trim() && !validateField(field, value);
        }) && formData.tone !== '';
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const maxLen = charLimits[name as keyof typeof charLimits];
        const truncated = maxLen ? value.slice(0, maxLen) : value;
        const updated = { ...formData, [name]: truncated };
        setFormData(updated);
        setTouched(prev => ({ ...prev, [name]: true }));
        if (errors[name]) {
            const error = validateField(name, truncated);
            setErrors(prev => ({ ...prev, [name]: error }));
        }
        if (onInputEdit) onInputEdit();
        if (onInputChange) onInputChange(updated);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setTouched({ firstName: true, product: true, audience: true, offer: true, tone: true });
        if (!validate()) return;

        if (isRewriting) {
            const params: any = {
                ...formData,
                firstName: formData.firstName.trim(),
                product: formData.product.trim(),
                audience: formData.audience.trim(),
                offer: formData.offer.trim(),
            };
            if (rewriteData.length) params.length = rewriteData.length;
            if (rewriteData.clarity) params.clarity = rewriteData.clarity;
            onSubmitRewrite?.(params);
        } else {
            onGenerate({
                ...formData,
                firstName: sanitizeInput(formData.firstName),
                product: sanitizeInput(formData.product),
                audience: sanitizeInput(formData.audience),
                offer: sanitizeInput(formData.offer),
            });
        }
    };

    const allValid = isValid();
    const allFilled = ['firstName', 'product', 'audience', 'offer', 'tone'].every(
        field => formData[field as keyof typeof formData].trim()
    );
    const canSubmit = allFilled && allValid;

    const scopeLabel = isSequenceScope
        ? 'Rewriting Entire Sequence'
        : isRewriting && activeEmail
            ? `Rewriting Email ${activeEmail.step}`
            : isEditing && activeEmail
                ? `Editing Email ${activeEmail.step}`
                : null;

    const scopeIcon = isSequenceScope
        ? <Layers size={14} style={{ marginRight: 6 }} />
        : isRewriting
            ? <RotateCcw size={14} style={{ marginRight: 6 }} />
            : null;

    const isBusy = isLoading || isProcessing;

    return (
        <form className="panel-container" onSubmit={handleSubmit} style={{ opacity: isEditing ? 0.5 : 1, pointerEvents: isEditing ? 'none' : undefined, transition: 'opacity 0.2s' }}>
            <div className="panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <h2 className="text-h3">Email details</h2>
                    {scopeLabel ? (
                        <p style={{ display: 'flex', alignItems: 'center', fontSize: 'var(--sys-type-caption-font-size)', color: 'var(--sys-color-primary, #6366f1)', fontWeight: 500, margin: 0 }}>
                            {scopeIcon}{scopeLabel}
                        </p>
                    ) : (
                        <p style={{ fontSize: 'var(--sys-type-caption-font-size)', color: 'var(--sys-color-text-muted)', fontWeight: 400, margin: 0 }}>
                            Add details to generate emails
                        </p>
                    )}
                </div>
                {(isRewriting || isEditing) && (
                    <button
                        type="button"
                        className="btn-ghost-sm"
                        onClick={() => useEmailStateStore.getState().exitMode(false)}
                        style={{ padding: '4px 8px', fontSize: '12px', fontWeight: 600, color: 'var(--sys-color-text-muted)' }}
                    >
                        Cancel
                    </button>
                )}
            </div>
            <fieldset disabled={isLoading} style={{ border: 'none', margin: 0 }} className="panel-content">
                <div className="form-group">
                    <label className="form-label" htmlFor="firstName">Your First Name</label>
                    <input
                        id="firstName"
                        name="firstName"
                        className={`form-input ${touched.firstName ? (errors.firstName ? 'invalid' : formData.firstName ? 'valid' : '') : ''}`}
                        value={formData.firstName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder=""
                        maxLength={charLimits.firstName}
                    />
                    {!(touched.firstName && errors.firstName) && <p className="helper-text">{helpers.firstName}</p>}
                    {touched.firstName && errors.firstName && <div className="form-error"><AlertCircle size={12} /> {errors.firstName}</div>}
                    {touched.firstName && !errors.firstName && formData.firstName && <div className="form-valid"><CheckCircle size={12} /></div>}
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="product">Product / Service</label>
                    <input
                        id="product"
                        name="product"
                        className={`form-input ${touched.product ? (errors.product ? 'invalid' : formData.product ? 'valid' : '') : ''}`}
                        value={formData.product}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder=""
                        maxLength={charLimits.product}
                    />
                    {!(touched.product && errors.product) && <p className="helper-text">{helpers.product}</p>}
                    {touched.product && errors.product && <div className="form-error"><AlertCircle size={12} /> {errors.product}</div>}
                    {touched.product && !errors.product && isVague(formData.product) && formData.product && <div className="form-warning"><AlertCircle size={12} /> Try being more specific</div>}
                    {touched.product && !errors.product && !isVague(formData.product) && formData.product && <div className="form-valid"><CheckCircle size={12} /></div>}
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="audience">Target Audience</label>
                    <input
                        id="audience"
                        name="audience"
                        className={`form-input ${touched.audience ? (errors.audience ? 'invalid' : formData.audience ? 'valid' : '') : ''}`}
                        value={formData.audience}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder=""
                        maxLength={charLimits.audience}
                    />
                    {!(touched.audience && errors.audience) && <p className="helper-text">{helpers.audience}</p>}
                    {touched.audience && errors.audience && <div className="form-error"><AlertCircle size={12} /> {errors.audience}</div>}
                    {touched.audience && !errors.audience && isVague(formData.audience) && formData.audience && <div className="form-warning"><AlertCircle size={12} /> Try being more specific</div>}
                    {touched.audience && !errors.audience && !isVague(formData.audience) && formData.audience && <div className="form-valid"><CheckCircle size={12} /></div>}
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="offer">Key Offer or Benefit</label>
                    <textarea
                        id="offer"
                        name="offer"
                        className={`form-input ${touched.offer ? (errors.offer ? 'invalid' : formData.offer ? 'valid' : '') : ''}`}
                        style={{ minHeight: '80px', resize: 'vertical' }}
                        value={formData.offer}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder=""
                        maxLength={charLimits.offer}
                    />
                    {!(touched.offer && errors.offer) && <p className="helper-text">{helpers.offer}</p>}
                    {touched.offer && errors.offer && <div className="form-error"><AlertCircle size={12} /> {errors.offer}</div>}
                    {touched.offer && !errors.offer && isVague(formData.offer) && formData.offer && <div className="form-warning"><AlertCircle size={12} /> Try being more specific</div>}
                    {touched.offer && !errors.offer && !isVague(formData.offer) && formData.offer && <div className="form-valid"><CheckCircle size={12} /></div>}
                </div>

                <div className="form-group">
                    <label className="form-label">Choose a tone</label>
                    <div className="tone-selector">
                        {tones.map(tone => (
                            <div
                                key={tone}
                                title={toneDescriptions[tone as keyof typeof toneDescriptions]}
                                className={`tone-chip ${formData.tone === tone ? 'active' : ''}`}
                                onClick={() => {
                                    const updated = { ...formData, tone };
                                    setFormData(updated);
                                    if (errors.tone) setErrors(prev => ({ ...prev, tone: '' }));
                                    if (onInputEdit) onInputEdit();
                                    if (onInputChange) onInputChange(updated);
                                }}
                            >
                                {tone.charAt(0).toUpperCase() + tone.slice(1)}
                            </div>
                        ))}
                    </div>
                    {touched.tone && errors.tone && <div className="form-error"><AlertCircle size={12} /> {errors.tone}</div>}
                </div>

                {isRewriting && (
                    <>
                        <div className="form-group" style={{ marginTop: 'var(--sys-space-4)' }}>
                            <label className="form-label">Length Adjustment</label>
                            <div className="tone-selector">
                                {(['shorter', 'longer'] as const).map(len => (
                                    <div
                                        key={len}
                                        className={`tone-chip ${rewriteData.length === len ? 'active' : ''}`}
                                        onClick={() => setRewriteData(prev => ({ ...prev, length: prev.length === len ? '' : len }))}
                                    >
                                        {len.charAt(0).toUpperCase() + len.slice(1)}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Clarity Adjustment</label>
                            <div className="tone-selector">
                                {(['simplify', 'expand'] as const).map(clarity => (
                                    <div
                                        key={clarity}
                                        className={`tone-chip ${rewriteData.clarity === clarity ? 'active' : ''}`}
                                        onClick={() => setRewriteData(prev => ({ ...prev, clarity: prev.clarity === clarity ? '' : clarity }))}
                                    >
                                        {clarity.charAt(0).toUpperCase() + clarity.slice(1)}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </fieldset>

            <div className="panel-footer">
                <Button
                    type="submit"
                    className="auth-button"
                    isLoading={isBusy}
                    loadingText="Starting generation..."
                    disabled={isRewriting ? isBusy : !canSubmit}
                    style={{ width: '100%' }}
                    title={!isRewriting && !canSubmit ? "Fill in all fields and choose a tone to continue." : undefined}
                >
                    {!isBusy && <Sparkles size={18} style={{ marginRight: '8px' }} />}
                    {isRewriting ? 'Rewrite Sequence' : 'Generate Sequence'}
                </Button>

                <p className="compliance-notice">
                    Ensure your outreach complies with applicable email laws (CAN-SPAM, GDPR, CASL).
                </p>
            </div>
        </form>
    );
}