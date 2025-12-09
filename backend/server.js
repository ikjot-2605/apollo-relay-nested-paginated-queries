const { ApolloServer, gql } = require("apollo-server");

const typeDefs = gql`
  interface Node {
    id: ID!
  }

  type Thread implements Node {
    id: ID!
    title: String!
    replyWrapper: ReplyWrapper!
  }

  type ReplyWrapper {
    id: ID!
    replies(first: Int, after: String): ReplyConnection!
  }

  type Reply implements Node {
    id: ID!
    text: String!
  }

  type ThreadConnection {
    edges: [ThreadEdge!]!
    pageInfo: PageInfo!
  }

  type ThreadEdge {
    node: Thread
    cursor: String!
  }

  type ReplyConnection {
    edges: [ReplyEdge!]!
    pageInfo: PageInfo!
  }

  type ReplyEdge {
    node: Reply
    cursor: String!
  }

  type PageInfo {
    hasNextPage: Boolean!
    endCursor: String
    hasPreviousPage: Boolean!
    startCursor: String
  }

  type Query {
    threads(first: Int, after: String): ThreadConnection!
    node(id: ID!): Node
  }
`;

function generateThread(threadNum) {
  const numReplies = Math.floor(Math.random() * 50) + 1;
  const replies = [];
  
  for (let i = 0; i < numReplies; i++) {
    replies.push({
      id: `reply-${threadNum}-${i + 1}`,
      text: `Reply ${i + 1} on thread ${threadNum}: ${generateRandomText()}`,
    });
  }
  
  return {
    id: `thread-${threadNum}`,
    title: `Thread ${threadNum}: ${generateRandomTitle()}`,
    replies,
  };
}

function generateRandomTitle() {
  const topics = [
    'Discussion about React',
    'GraphQL Best Practices',
    'Relay Pagination Tips',
    'Frontend Architecture',
    'State Management',
    'Performance Optimization',
    'TypeScript Patterns',
    'Code Review',
    'Testing Strategies',
    'CI/CD Pipeline',
    'Database Design',
    'API Development',
    'Security Concerns',
    'DevOps Tools',
    'Microservices',
  ];
  return topics[Math.floor(Math.random() * topics.length)];
}

function generateRandomText() {
  const phrases = [
    'I totally agree with this approach',
    'Has anyone tried this in production?',
    'This might cause performance issues',
    'Great point, thanks for sharing',
    'I encountered a similar problem',
    'This worked perfectly for me',
    'Could you elaborate on this?',
    'Interesting perspective',
    'What about edge cases?',
    'This is very helpful',
    'I have some concerns',
    'Let me add to this',
    'From my experience',
    'That makes sense',
    'Thanks for the clarification',
  ];
  return phrases[Math.floor(Math.random() * phrases.length)];
}

const threadCache = new Map();

function getThread(threadNum) {
  if (!threadCache.has(threadNum)) {
    threadCache.set(threadNum, generateThread(threadNum));
  }
  return threadCache.get(threadNum);
}

function getThreadsInRange(start, end, requestedFields = {}) {
  const threads = [];
  for (let i = start; i < end; i++) {
    const needsFullThread = requestedFields.replies;
    
    let thread;
    if (needsFullThread) {
      thread = getThread(i);
    } else {
      thread = {
        id: `thread-${i}`,
        title: `Thread ${i}: ${generateRandomTitle()}`,
      };
    }
    const filteredThread = { id: thread.id };
    
    if (requestedFields.title) {
      filteredThread.title = thread.title;
    }
    if (requestedFields.replies && thread.replies) {
      filteredThread.replies = thread.replies;
    }
    
    threads.push(filteredThread);
  }
  return threads;
}

function getRequestedFields(info) {
  const fields = {};
  const threadFields = info.fieldNodes[0]?.selectionSet?.selections
    ?.find(s => s.name?.value === 'edges')
    ?.selectionSet?.selections
    ?.find(s => s.name?.value === 'node')
    ?.selectionSet?.selections || [];
  
  threadFields.forEach(field => {
    if (field.name) {
      fields[field.name.value] = true;
    }
  });
  
  return fields;
}

function encodeCursor(prefix, index) {
  return Buffer.from(`${prefix}:${index}`, "utf8").toString("base64");
}

function decodeCursor(cursor, expectedPrefix) {
  if (!cursor) return null;
  const decoded = Buffer.from(cursor, "base64").toString("utf8");
  const [prefix, indexStr] = decoded.split(":");
  if (prefix !== expectedPrefix) {
    throw new Error(
      `Invalid cursor prefix. Expected ${expectedPrefix}, got ${prefix}`
    );
  }
  const index = parseInt(indexStr, 10);
  if (Number.isNaN(index)) {
    throw new Error("Invalid cursor index");
  }
  return index;
}

const resolvers = {
  Query: {
    threads: (_, { first = 10, after }, context, info) => {
      const startIndex = after != null ? decodeCursor(after, "thread") + 1 : 0;
      const requestedFields = getRequestedFields(info);
      console.log("Query.threads - Requested fields:", requestedFields);

      const slice = getThreadsInRange(startIndex, startIndex + first, requestedFields);

      const edges = slice.map((thread, i) => {
        const realIndex = startIndex + i;
        return {
          node: thread,
          cursor: encodeCursor("thread", realIndex),
        };
      });

      const endCursor = edges.length ? edges[edges.length - 1].cursor : null;
      const startCursor = edges.length ? edges[0].cursor : null;

      const hasNextPage = true;
      const hasPreviousPage = startIndex > 0;

      return {
        edges,
        pageInfo: {
          hasNextPage,
          hasPreviousPage,
          startCursor,
          endCursor,
        },
      };
    },

    node: (_, { id }) => {
      const threadMatch = id.match(/^thread-(\d+)$/);
      if (threadMatch) {
        const threadNum = parseInt(threadMatch[1], 10);
        return getThread(threadNum);
      }

      const replyMatch = id.match(/^reply-(\d+)-(\d+)$/);
      if (replyMatch) {
        const threadNum = parseInt(replyMatch[1], 10);
        const replyNum = parseInt(replyMatch[2], 10);
        const thread = getThread(threadNum);
        return thread.replies[replyNum - 1] || null;
      }

      return null;
    },
  },

  Thread: {
    replyWrapper: (thread) => {
      console.log("Thread.replyWrapper resolver - thread object:", thread);
      // Only return the id, not the full thread data
      return {
        id: thread.id,
      };
    },
  },

  ReplyWrapper: {
    replies: (replyWrapper, { first = 10, after }) => {
      console.log("ReplyWrapper object:", replyWrapper);
      
      // Now we need to fetch the thread by ID to get its replies
      const threadMatch = replyWrapper.id.match(/^thread-(\d+)$/);
      if (!threadMatch) {
        return { edges: [], pageInfo: { hasNextPage: false, hasPreviousPage: false, startCursor: null, endCursor: null } };
      }
      
      const threadNum = parseInt(threadMatch[1], 10);
      const thread = getThread(threadNum);
      const replies = thread.replies || [];

      const startIndex =
        after != null ? decodeCursor(after, `reply-${replyWrapper.id}`) + 1 : 0;

      const slice = replies.slice(startIndex, startIndex + first);

      const edges = slice.map((reply, i) => {
        const realIndex = startIndex + i;
        return {
          node: reply,
          cursor: encodeCursor(`reply-${replyWrapper.id}`, realIndex),
        };
      });

      const endCursor = edges.length ? edges[edges.length - 1].cursor : null;
      const startCursor = edges.length ? edges[0].cursor : null;

      const hasNextPage = startIndex + slice.length < replies.length;
      const hasPreviousPage = startIndex > 0;

      return {
        edges,
        pageInfo: {
          hasNextPage,
          hasPreviousPage,
          startCursor,
          endCursor,
        },
      };
    },
  },

  Node: {
    __resolveType(obj) {
      if (Object.prototype.hasOwnProperty.call(obj, "title")) {
        return "Thread";
      }
      if (Object.prototype.hasOwnProperty.call(obj, "text")) {
        return "Reply";
      }
      return null;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Mock GraphQL server ready at ${url}`);
});
