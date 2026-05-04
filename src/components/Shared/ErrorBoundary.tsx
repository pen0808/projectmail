import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null
    };

    public static getDerivedStateFromError(error: Error): State {
        // Update state so the next render will show the fallback UI.
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught component error:', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100vh',
                    width: '100%',
                    padding: 'var(--sys-space-4)',
                    textAlign: 'center',
                    fontFamily: 'var(--sys-font-body)'
                }}>
                    <AlertCircle size={64} style={{ color: 'var(--sys-color-danger-text)', marginBottom: 'var(--sys-space-4)' }} />
                    <h1 className="text-h2" style={{ marginBottom: 'var(--sys-space-2)' }}>Something went wrong</h1>
                    <p style={{ color: 'var(--sys-color-text-muted)', marginBottom: 'var(--sys-space-6)', maxWidth: '400px' }}>
                        An unexpected error has occurred. Please reload the page to continue.
                    </p>
                    <Button variant="primary" onClick={() => window.location.reload()}>
                        <RefreshCw size={18} style={{ marginRight: '8px' }} />
                        Reload Page
                    </Button>
                </div>
            );
        }

        return this.props.children;
    }
}
