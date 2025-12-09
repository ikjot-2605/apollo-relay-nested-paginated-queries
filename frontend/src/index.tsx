import React from 'react';
import ReactDOM from 'react-dom/client';
import { ApolloProvider } from '@apollo/client/react';
import { useLazyLoadQuery } from '@graphitation/apollo-react-relay-duct-tape';
import { apolloClient } from './environment';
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

// Component to use useLazyLoadQuery hook from duct-tape
const App: React.FC = () => {
  const { data, error } = useLazyLoadQuery<ThreadsRootQueryType>(
    ThreadsRootQuery,
    { count: 5, cursor: null } // why cursor is null? 
  );

  console.log('Query state:', { data, error });

  if (error) {
    console.error('Query error:', error);
    return <div>Error: {error.message}</div>;
  }

  if (!data) {
    console.log('Loading initial data...');
    return <div>Loading threads...</div>;
  }

  console.log('Data loaded, passing to ThreadsRoot');
  return <ThreadsRoot queryRef={data} />;
};

const rootEl = document.getElementById('root')!;
const root = ReactDOM.createRoot(rootEl);

root.render(
  <ErrorBoundary>
    <ApolloProvider client={apolloClient}>
      <App />
    </ApolloProvider>
  </ErrorBoundary>
);
