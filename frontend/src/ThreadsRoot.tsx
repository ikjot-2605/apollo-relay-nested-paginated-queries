import React from 'react';
import type { ThreadsRootQuery as ThreadsRootQueryType } from './__generated__/ThreadsRootQuery.graphql';
import { ThreadsList } from './ThreadsList';

type Props = {
  queryRef: ThreadsRootQueryType['response'];
};

export function ThreadsRoot(props: Props) {
  // The queryRef contains fragment spreads, pass it directly to ThreadsList
  return <ThreadsList queryRef={props.queryRef} />;
}
