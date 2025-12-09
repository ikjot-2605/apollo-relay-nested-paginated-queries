import { graphql } from 'react-relay';
import React from 'react';


export const ThreadsRootQuery = graphql`
  query ThreadsRootQuery($count: Int!, $cursor: String) {
    ...ThreadsList_query @arguments(count: $count, cursor: $cursor)
  }
`;
