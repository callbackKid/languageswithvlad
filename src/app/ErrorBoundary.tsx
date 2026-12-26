import { type ErrorInfo, type ReactNode, Component } from 'react';

import { common, translator } from '@/shared/i18n';
import { Button, Note } from '@/shared/ui/controls';

import { reportError } from './model/errorReporting';

type ErrorBoundaryProps = {
  children: ReactNode;
  onRetry?: () => void;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    reportError(error, 'React render');
    console.error('Render error', error, info.componentStack);
  }

  private handleRetry = () => {
    if (this.props.onRetry) {
      this.props.onRetry();

      return;
    }

    this.setState({ hasError: false });
  };

  override render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { t } = translator(common);

    return (
      <main className="page">
        <Note tone="err" role="alert">
          <h1>{t('somethingWrong')}</h1>
          <Button onClick={this.handleRetry}>{t('tryAgain')}</Button>
        </Note>
      </main>
    );
  }
}

export default ErrorBoundary;
