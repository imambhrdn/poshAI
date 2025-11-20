"use client";

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from './button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card';
import { AlertTriangle, RefreshCw, Bug } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
  retryCount: number;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  maxRetries?: number;
  componentName?: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  private retryTimeouts: NodeJS.Timeout[] = [];

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      retryCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({
      error,
      errorInfo,
    });

    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error Boundary caught an error:', error, errorInfo);
    }

    // Send error to monitoring service in production
    if (process.env.NODE_ENV === 'production') {
      this.logErrorToService(error, errorInfo);
    }

    // Call custom error handler
    this.props.onError?.(error, errorInfo);
  }

  componentWillUnmount() {
    // Clear any pending retry timeouts
    this.retryTimeouts.forEach(timeout => clearTimeout(timeout));
  }

  private logErrorToService = (error: Error, errorInfo: ErrorInfo) => {
    // Integration with error monitoring services like Sentry, LogRocket, etc.
    try {
      // Example for Sentry:
      // Sentry.captureException(error, {
      //   contexts: {
      //     react: {
      //       componentStack: errorInfo.componentStack,
      //     },
      //   },
      // });

      // For now, just log to console
      console.error('Production error:', {
        message: error.message,
        stack: error.stack,
        componentStack: errorInfo.componentStack,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      });
    } catch (loggingError) {
      console.error('Failed to log error:', loggingError);
    }
  };

  private handleRetry = () => {
    const { maxRetries = 3 } = this.props;
    const { retryCount } = this.state;

    if (retryCount < maxRetries) {
      this.setState(prevState => ({
        hasError: false,
        error: undefined,
        errorInfo: undefined,
        retryCount: prevState.retryCount + 1,
      }));
    }
  };

  private handleHardReset = () => {
    // Clear all state and force a complete page reload
    this.setState({
      hasError: false,
      error: undefined,
      errorInfo: undefined,
      retryCount: 0,
    });

    // Force page reload to clear any persistent state
    window.location.reload();
  };

  private reportBug = () => {
    const { error, errorInfo } = this.state;
    const { componentName } = this.props;

    const bugReport = {
      error: error?.message,
      stack: error?.stack,
      componentStack: errorInfo?.componentStack,
      componentName,
      url: window.location.href,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
    };

    // Create mailto link with bug report
    const subject = encodeURIComponent('Bug Report - PoshAI');
    const body = encodeURIComponent(
      `Bug Report:\n\n${JSON.stringify(bugReport, null, 2)}`
    );
    window.open(`mailto:support@posh-ai.com?subject=${subject}&body=${body}`);
  };

  render() {
    const { hasError, error, retryCount } = this.state;
    const { children, fallback, maxRetries = 3, componentName } = this.props;

    if (hasError) {
      // Custom fallback component
      if (fallback) {
        return <>{fallback}</>;
      }

      // Default error UI
      return (
        <div className="min-h-[400px] flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <CardTitle className="text-destructive">Oops! Something went wrong</CardTitle>
              <CardDescription>
                {componentName && `An error occurred in ${componentName}.`}
                {retryCount > 0 && ` (Attempt ${retryCount} of ${maxRetries})`}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {process.env.NODE_ENV === 'development' && error && (
                <div className="bg-muted p-3 rounded text-xs font-mono">
                  <div className="font-semibold mb-2">Error Details:</div>
                  <div className="text-red-600">{error.message}</div>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <Button
                  onClick={this.handleRetry}
                  disabled={retryCount >= maxRetries}
                  className="w-full"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  {retryCount >= maxRetries ? 'Max retries reached' : 'Try Again'}
                </Button>

                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" onClick={this.reportBug}>
                    <Bug className="h-4 w-4 mr-2" />
                    Report Bug
                  </Button>

                  <Button variant="outline" onClick={this.handleHardReset}>
                    Refresh Page
                  </Button>
                </div>
              </div>

              {retryCount >= maxRetries && (
                <div className="text-sm text-muted-foreground text-center">
                  If the problem persists, please contact our support team.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      );
    }

    return <>{children}</>;
  }
}

// Hook for catching errors in functional components
export function useErrorHandler() {
  return (error: Error, errorInfo?: string) => {
    console.error('Error caught by error handler:', error);

    if (process.env.NODE_ENV === 'production') {
      // Send to error monitoring service
      console.error('Production error:', {
        message: error.message,
        stack: error.stack,
        errorInfo,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      });
    }
  };
}

// Specialized error boundary for async operations
export function AsyncErrorBoundary({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  return (
    <ErrorBoundary
      fallback={fallback}
      onError={(error, errorInfo) => {
        console.error('Async operation failed:', error, errorInfo);
      }}
    >
      {children}
    </ErrorBoundary>
  );
}

// Error boundary specifically for image loading errors
export function ImageErrorBoundary({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  return (
    <ErrorBoundary
      fallback={
        fallback || (
          <div className="flex items-center justify-center w-full h-full bg-muted text-muted-foreground">
            <div className="text-center">
              <div className="text-4xl mb-2">🖼️</div>
              <p className="text-sm">Failed to load image</p>
            </div>
          </div>
        )
      }
      onError={(error, errorInfo) => {
        console.error('Image loading failed:', error, errorInfo);
      }}
    >
      {children}
    </ErrorBoundary>
  );
}