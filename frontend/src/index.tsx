import React from 'react';
import ReactDOM from 'react-dom/client';
import { RelayEnvironmentProvider, loadQuery } from 'react-relay/hooks';
import { environment } from './environment';
import { ThreadsRoot } from './ThreadsRoot';
import { ThreadsRootQuery } from './ThreadsRootQuery';
import type { ThreadsRootQuery as ThreadsRootQueryType } from './__generated__/ThreadsRootQuery.graphql';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h1>Something went wrong.</h1>
          <pre>{this.state.error?.toString()}</pre>
        </div>
      );
    }

    return this.props.children;
  }
}

const preloadedQuery = loadQuery<ThreadsRootQueryType>(
  environment,
  ThreadsRootQuery,
  { count: 5, cursor: null }
);

const rootEl = document.getElementById('root')!;
const root = ReactDOM.createRoot(rootEl);

root.render(
  <ErrorBoundary>
    <RelayEnvironmentProvider environment={environment}>
      <React.Suspense fallback={<div>Loading threads...</div>}>
        <ThreadsRoot preloadedQuery={preloadedQuery} />
      </React.Suspense>
    </RelayEnvironmentProvider>
  </ErrorBoundary>
);
