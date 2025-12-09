import React from 'react';
import { usePreloadedQuery } from 'react-relay';
import type { PreloadedQuery } from 'react-relay/hooks';
import type { ThreadsRootQuery as ThreadsRootQueryType } from './__generated__/ThreadsRootQuery.graphql';
import { ThreadsRootQuery } from './ThreadsRootQuery';
import { ThreadsList } from './ThreadsList';

type Props = {
  preloadedQuery: any;
};

export function ThreadsRoot(props: Props) {
  const data = usePreloadedQuery<ThreadsRootQueryType>(
    ThreadsRootQuery,          
    props.preloadedQuery
  );

  return <ThreadsList queryRef={data} />;
}
