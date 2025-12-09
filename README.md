# Apollo React Relay Duct Tape - Nested Pagination POC

POC demonstrating **@graphitation/apollo-react-relay-duct-tape** for nested pagination with Relay-style queries on Apollo Client.

## 🎯 Goal

Write Relay-style queries (fragments, connections, pagination) while using Apollo Client, supporting future migration to pure Relay.

## 🚀 Quick Start

```bash
# Backend (Terminal 1)
cd backend && npm install && node server.js

# Frontend (Terminal 2)
cd frontend && npm install --legacy-peer-deps
npm run relay:build  # Generate types
npm start           # Start dev server → http://localhost:8080
```

## Test Pagination

- Initial load: 5 threads, each with 2 replies
- Click "Load more replies" → loads 2 more replies for that thread
- Click "Load more threads" → loads 5 more threads
- Each pagination level works independently

## 📦 Key Tech

- **@graphitation/apollo-react-relay-duct-tape** - Relay API on Apollo
- **@apollo/client@3.6.9** - ⚠️ Must use v3.x (NOT v4)
- **@graphitation/graphql-js-tag** - GraphQL tagged templates
- React, TypeScript, Apollo Server

## 🔑 Code Example

```typescript
import { graphql } from '@graphitation/graphql-js-tag';
import { usePaginationFragment } from '@graphitation/apollo-react-relay-duct-tape';

const { data, loadNext, hasNext } = usePaginationFragment(
  graphql`
    fragment ThreadsList_query on Query
    @refetchable(queryName: "ThreadsListPaginationQuery") {
      threads(first: $count, after: $cursor)
        @connection(key: "ThreadsList_threads") {
        edges {
          node {
            id
            title
          }
        }
      }
    }
  `,
  queryRef
);
```

## ⚠️ Important

- **Must use Apollo Client v3.6.x** (NOT v4): `npm install @apollo/client@3.6.9 --legacy-peer-deps`
- **Import pattern**:
  ```typescript
  import { graphql } from '@graphitation/graphql-js-tag';  // ✅
  import { usePaginationFragment } from '@graphitation/apollo-react-relay-duct-tape';  // ✅
  ```


## 🛠️ Commands

```bash
npm run relay:build  # Generate types
npm run relay        # Watch mode
npm start           # Dev server
```

## Additional Resources

- [Graphitation Documentation](https://microsoft.github.io/graphitation/)
- [Apollo React Relay Duct Tape Intro](https://microsoft.github.io/graphitation/docs/packages/apollo-react-relay-duct-tape/intro)
- [usePaginationFragment](https://microsoft.github.io/graphitation/docs/packages/apollo-react-relay-duct-tape/use-pagination-fragment)
- [useLazyLoadQuery](https://microsoft.github.io/graphitation/docs/packages/apollo-react-relay-duct-tape/use-lazy-load-query)
