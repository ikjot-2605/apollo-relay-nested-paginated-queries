import React from 'react';
import { graphql } from '@graphitation/graphql-js-tag';
import { usePaginationFragment } from '@graphitation/apollo-react-relay-duct-tape';
import type { ThreadsList_query$key } from './__generated__/ThreadsList_query.graphql';
import { ThreadReplies } from './ThreadReplies';

type Props = {
  queryRef: ThreadsList_query$key;
};

export function ThreadsList(props: Props) {
  const {
    data,
    loadNext,
    hasNext,
    isLoadingNext,
  } = usePaginationFragment(
    graphql`
      fragment ThreadsList_query on Query
      @refetchable(queryName: "ThreadsListPaginationQuery")
      @argumentDefinitions(
        count: { type: "Int", defaultValue: 10 }
        cursor: { type: "String" }
      ) {
        threads(first: $count, after: $cursor)
          @connection(key: "ThreadsList_threads") {
          edges {
            node {
              id
              title
              ...ThreadReplies_thread
            }
          }
        }
      }
    `,
    props.queryRef
  );

  const threadEdges = data.threads?.edges ?? [];

  return (
    <div>
      <h2>Threads</h2>
      <ul>
        {threadEdges.map((edge) =>
          edge?.node ? (
            <li key={edge.node.id}>
              <div>
                <strong>{edge.node.title}</strong>
              </div>
              <ThreadReplies threadRef={edge.node} />
            </li>
          ) : null
        )}
      </ul>

      {hasNext && (
        <button onClick={() => loadNext(5)} disabled={isLoadingNext}>
          {isLoadingNext ? 'Loading…' : 'Load more threads'}
        </button>
      )}
    </div>
  );
}
