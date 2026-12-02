import { Component, type ErrorInfo, type ReactNode } from 'react';

import { common, translator } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';

interface ErrorBoundaryProps {
  children: ReactNode;
  onRetry?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

// Catches render errors in a page or the root tree and offers a localized retry button.
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Render error', error, info.componentStack);
  }

  private handleRetry = () => {
    if (this.props.onRetry) {
      this.props.onRetry();
      return;
    }
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    const { t } = translator(common);
    return (
      <main className="page">
        <div className="note err" role="alert">
          <p>{t('somethingWrong')}</p>
          <Button onClick={this.handleRetry}>{t('tryAgain')}</Button>
        </div>
      </main>
    );
  }
}

export default ErrorBoundary;
