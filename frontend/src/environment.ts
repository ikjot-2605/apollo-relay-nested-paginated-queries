import { ApolloClient, InMemoryCache, HttpLink, defaultDataIdFromObject } from '@apollo/client';
import { typePoliciesWithGlobalObjectIdStoreKeys } from '@graphitation/apollo-react-relay-duct-tape';

// Create Apollo Client with duct-tape configuration
export const apolloClient = new ApolloClient({
  link: new HttpLink({
    uri: '/graphql',
    credentials: 'same-origin',
  }),
  cache: new InMemoryCache({
    addTypename: true,
    possibleTypes: {
      Node: ['Thread', 'Reply'],
    },
    typePolicies: {
      ...typePoliciesWithGlobalObjectIdStoreKeys,
      Query: {
        fields: {
          ...typePoliciesWithGlobalObjectIdStoreKeys.Query.fields,
          threads: {
            keyArgs: false,
            merge(existing, incoming, { args }) {
              if (!existing) return incoming;
              if (!args?.after) return incoming;
              
              return {
                ...incoming,
                edges: [...(existing.edges || []), ...(incoming.edges || [])],
              };
            },
          },
        },
      },
      Thread: {
        fields: {
          ...typePoliciesWithGlobalObjectIdStoreKeys.Node?.fields,
          replies: {
            keyArgs: false,
            merge(existing, incoming, { args }) {
              if (!existing) return incoming;
              if (!args?.after) return incoming;
              
              return {
                ...incoming,
                edges: [...(existing.edges || []), ...(incoming.edges || [])],
              };
            },
          },
        },
      },
      Reply: {
        fields: {
          ...typePoliciesWithGlobalObjectIdStoreKeys.Node?.fields,
        },
      },
    },
    dataIdFromObject(responseObject, keyFieldsContext) {
      if (
        responseObject.id &&
        responseObject.__typename &&
        ['Thread', 'Reply'].includes(responseObject.__typename)
      ) {
        return responseObject.id as string;
      }
      return defaultDataIdFromObject(responseObject, keyFieldsContext);
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
  },
});
