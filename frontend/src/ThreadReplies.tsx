import React from 'react';
import { graphql } from '@graphitation/graphql-js-tag';
import { usePaginationFragment } from '@graphitation/apollo-react-relay-duct-tape';
import type { ThreadReplies_thread$key } from './__generated__/ThreadReplies_thread.graphql';

type Props = {
  threadRef: ThreadReplies_thread$key;
};

export function ThreadReplies(props: Props) {
  const {
    data,
    loadNext,
    hasNext,
    isLoadingNext,
  } = usePaginationFragment(
    graphql`
      fragment ThreadReplies_thread on Thread
      @refetchable(queryName: "ThreadRepliesPaginationQuery")
      @argumentDefinitions(
        count: { type: "Int", defaultValue: 2 }
        cursor: { type: "String" }
      ) {
        id
        replyWrapper {
          id
          replies(first: $count, after: $cursor)
            @connection(key: "ThreadReplies_replies") {
            edges {
              node {
                id
                text
              }
            }
            pageInfo {
              hasNextPage
              hasPreviousPage
              endCursor
              startCursor
            }
          }
        }
      }
    `,
    props.threadRef
  );

  const replyEdges = data.replyWrapper?.replies?.edges ?? [];

  return (
    <div style={{ marginLeft: 16 }}>
      <ul>
        {replyEdges.map((edge) =>
          edge?.node ? (
            <li key={edge.node.id}>{edge.node.text}</li>
          ) : null
        )}
      </ul>

      {hasNext && (
        <button onClick={() => loadNext(2)} disabled={isLoadingNext}>
          {isLoadingNext ? 'Loading replies…' : 'Load more replies'}
        </button>
      )}
    </div>
  );
}
