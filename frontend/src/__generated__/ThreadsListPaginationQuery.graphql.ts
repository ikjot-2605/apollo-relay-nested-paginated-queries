// @apollo-react-relay-duct-tape
/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { FragmentRefs } from "@graphitation/apollo-react-relay-duct-tape";
export type ThreadsListPaginationQueryVariables = {
    count?: number | null | undefined;
    cursor?: string | null | undefined;
};
export type ThreadsListPaginationQueryResponse = {
    readonly " $fragmentSpreads": FragmentRefs<"ThreadsList_query">;
};
export type ThreadsListPaginationQuery = {
    readonly response: ThreadsListPaginationQueryResponse;
    readonly variables: ThreadsListPaginationQueryVariables;
};


export const documents: import("@graphitation/apollo-react-relay-duct-tape-compiler").CompiledArtefactModule = (function(){
var v0 = {
  "kind": "Name",
  "value": "ThreadsListPaginationQuery"
},
v1 = {
  "kind": "Variable",
  "name": {
    "kind": "Name",
    "value": "count"
  }
},
v2 = {
  "kind": "Name",
  "value": "cursor"
},
v3 = {
  "kind": "Variable",
  "name": (v2/*: any*/)
},
v4 = [
  {
    "kind": "VariableDefinition",
    "variable": (v1/*: any*/),
    "type": {
      "kind": "NamedType",
      "name": {
        "kind": "Name",
        "value": "Int"
      }
    },
    "defaultValue": {
      "kind": "IntValue",
      "value": "10"
    }
  },
  {
    "kind": "VariableDefinition",
    "variable": (v3/*: any*/),
    "type": {
      "kind": "NamedType",
      "name": {
        "kind": "Name",
        "value": "String"
      }
    }
  }
],
v5 = {
  "kind": "Name",
  "value": "ThreadsList_query_1G22uz"
},
v6 = {
  "kind": "FragmentSpread",
  "name": (v5/*: any*/)
},
v7 = {
  "kind": "Name",
  "value": "ThreadReplies_thread"
},
v8 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "id"
  }
},
v9 = {
  "kind": "Name",
  "value": "first"
},
v10 = {
  "kind": "Name",
  "value": "connection"
},
v11 = {
  "kind": "Name",
  "value": "key"
},
v12 = {
  "kind": "Name",
  "value": "edges"
},
v13 = {
  "kind": "Name",
  "value": "node"
},
v14 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "__typename"
  }
},
v15 = {
  "kind": "Field",
  "name": (v2/*: any*/)
},
v16 = {
  "kind": "Name",
  "value": "pageInfo"
},
v17 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "hasNextPage"
  }
},
v18 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "endCursor"
  }
},
v19 = {
  "kind": "NamedType",
  "name": {
    "kind": "Name",
    "value": "Query"
  }
},
v20 = {
  "kind": "Name",
  "value": "threads"
},
v21 = [
  {
    "kind": "Argument",
    "name": (v9/*: any*/),
    "value": (v1/*: any*/)
  },
  {
    "kind": "Argument",
    "name": {
      "kind": "Name",
      "value": "after"
    },
    "value": (v3/*: any*/)
  }
],
v22 = [
  {
    "kind": "Directive",
    "name": (v10/*: any*/),
    "arguments": [
      {
        "kind": "Argument",
        "name": (v11/*: any*/),
        "value": {
          "kind": "StringValue",
          "value": "ThreadsList_threads",
          "block": false
        }
      }
    ]
  }
],
v23 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "title"
  }
},
v24 = {
  "kind": "Field",
  "name": (v16/*: any*/),
  "selectionSet": {
    "kind": "SelectionSet",
    "selections": [
      (v18/*: any*/),
      (v17/*: any*/)
    ]
  }
},
v25 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "__fragments"
  },
  "directives": [
    {
      "kind": "Directive",
      "name": {
        "kind": "Name",
        "value": "client"
      }
    }
  ]
};
return {
  "executionQueryDocument": {
    "kind": "Document",
    "definitions": [
      {
        "kind": "OperationDefinition",
        "operation": "query",
        "name": (v0/*: any*/),
        "variableDefinitions": (v4/*: any*/),
        "selectionSet": {
          "kind": "SelectionSet",
          "selections": [
            (v6/*: any*/)
          ]
        }
      },
      {
        "kind": "FragmentDefinition",
        "name": (v7/*: any*/),
        "typeCondition": {
          "kind": "NamedType",
          "name": {
            "kind": "Name",
            "value": "Thread"
          }
        },
        "selectionSet": {
          "kind": "SelectionSet",
          "selections": [
            (v8/*: any*/),
            {
              "kind": "Field",
              "name": {
                "kind": "Name",
                "value": "replyWrapper"
              },
              "selectionSet": {
                "kind": "SelectionSet",
                "selections": [
                  (v8/*: any*/),
                  {
                    "kind": "Field",
                    "name": {
                      "kind": "Name",
                      "value": "replies"
                    },
                    "arguments": [
                      {
                        "kind": "Argument",
                        "name": (v9/*: any*/),
                        "value": {
                          "kind": "IntValue",
                          "value": "2"
                        }
                      }
                    ],
                    "directives": [
                      {
                        "kind": "Directive",
                        "name": (v10/*: any*/),
                        "arguments": [
                          {
                            "kind": "Argument",
                            "name": (v11/*: any*/),
                            "value": {
                              "kind": "StringValue",
                              "value": "ThreadReplies_replies",
                              "block": false
                            }
                          }
                        ]
                      }
                    ],
                    "selectionSet": {
                      "kind": "SelectionSet",
                      "selections": [
                        {
                          "kind": "Field",
                          "name": (v12/*: any*/),
                          "selectionSet": {
                            "kind": "SelectionSet",
                            "selections": [
                              {
                                "kind": "Field",
                                "name": (v13/*: any*/),
                                "selectionSet": {
                                  "kind": "SelectionSet",
                                  "selections": [
                                    (v8/*: any*/),
                                    {
                                      "kind": "Field",
                                      "name": {
                                        "kind": "Name",
                                        "value": "text"
                                      }
                                    },
                                    (v14/*: any*/)
                                  ]
                                }
                              },
                              (v15/*: any*/)
                            ]
                          }
                        },
                        {
                          "kind": "Field",
                          "name": (v16/*: any*/),
                          "selectionSet": {
                            "kind": "SelectionSet",
                            "selections": [
                              (v17/*: any*/),
                              {
                                "kind": "Field",
                                "name": {
                                  "kind": "Name",
                                  "value": "hasPreviousPage"
                                }
                              },
                              (v18/*: any*/),
                              {
                                "kind": "Field",
                                "name": {
                                  "kind": "Name",
                                  "value": "startCursor"
                                }
                              }
                            ]
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            }
          ]
        }
      },
      {
        "kind": "FragmentDefinition",
        "name": (v5/*: any*/),
        "typeCondition": (v19/*: any*/),
        "selectionSet": {
          "kind": "SelectionSet",
          "selections": [
            {
              "kind": "Field",
              "name": (v20/*: any*/),
              "arguments": (v21/*: any*/),
              "directives": (v22/*: any*/),
              "selectionSet": {
                "kind": "SelectionSet",
                "selections": [
                  {
                    "kind": "Field",
                    "name": (v12/*: any*/),
                    "selectionSet": {
                      "kind": "SelectionSet",
                      "selections": [
                        {
                          "kind": "Field",
                          "name": (v13/*: any*/),
                          "selectionSet": {
                            "kind": "SelectionSet",
                            "selections": [
                              (v8/*: any*/),
                              (v23/*: any*/),
                              {
                                "kind": "FragmentSpread",
                                "name": (v7/*: any*/)
                              },
                              (v14/*: any*/)
                            ]
                          }
                        },
                        (v15/*: any*/)
                      ]
                    }
                  },
                  (v24/*: any*/)
                ]
              }
            }
          ]
        }
      }
    ]
  },
  "watchQueryDocument": {
    "kind": "Document",
    "definitions": [
      {
        "kind": "OperationDefinition",
        "operation": "query",
        "name": (v0/*: any*/),
        "variableDefinitions": (v4/*: any*/),
        "selectionSet": {
          "kind": "SelectionSet",
          "selections": [
            (v6/*: any*/),
            (v25/*: any*/)
          ]
        }
      },
      {
        "kind": "FragmentDefinition",
        "name": (v5/*: any*/),
        "typeCondition": (v19/*: any*/),
        "selectionSet": {
          "kind": "SelectionSet",
          "selections": [
            {
              "kind": "Field",
              "name": (v20/*: any*/),
              "arguments": (v21/*: any*/),
              "directives": (v22/*: any*/),
              "selectionSet": {
                "kind": "SelectionSet",
                "selections": [
                  {
                    "kind": "Field",
                    "name": (v12/*: any*/),
                    "selectionSet": {
                      "kind": "SelectionSet",
                      "selections": [
                        {
                          "kind": "Field",
                          "name": (v13/*: any*/),
                          "selectionSet": {
                            "kind": "SelectionSet",
                            "selections": [
                              (v8/*: any*/),
                              (v23/*: any*/),
                              (v14/*: any*/),
                              {
                                "kind": "InlineFragment",
                                "typeCondition": {
                                  "kind": "NamedType",
                                  "name": {
                                    "kind": "Name",
                                    "value": "Node"
                                  }
                                },
                                "selectionSet": {
                                  "kind": "SelectionSet",
                                  "selections": [
                                    (v25/*: any*/)
                                  ]
                                }
                              }
                            ]
                          }
                        },
                        (v15/*: any*/)
                      ]
                    }
                  },
                  (v24/*: any*/)
                ]
              }
            }
          ]
        }
      }
    ]
  },
  "metadata": {
    "mainFragment": {
      "name": "ThreadsList_query_1G22uz",
      "typeCondition": "Query"
    },
    "connection": {
      "selectionPath": [
        "threads"
      ],
      "forwardCountVariable": "count",
      "forwardCursorVariable": "cursor"
    }
  }
};
})();

export default documents;