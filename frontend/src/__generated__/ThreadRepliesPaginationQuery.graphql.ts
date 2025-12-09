// @apollo-react-relay-duct-tape
/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { FragmentRefs } from "@graphitation/apollo-react-relay-duct-tape";
export type ThreadRepliesPaginationQueryVariables = {
    count?: number | null | undefined;
    cursor?: string | null | undefined;
    id: string;
};
export type ThreadRepliesPaginationQueryResponse = {
    readonly node: {
        readonly " $fragmentSpreads": FragmentRefs<"ThreadReplies_thread">;
    } | null;
};
export type ThreadRepliesPaginationQuery = {
    readonly response: ThreadRepliesPaginationQueryResponse;
    readonly variables: ThreadRepliesPaginationQueryVariables;
};


export const documents: import("@graphitation/apollo-react-relay-duct-tape-compiler").CompiledArtefactModule = (function(){
var v0 = {
  "kind": "Name",
  "value": "ThreadRepliesPaginationQuery"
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
v4 = {
  "kind": "Name",
  "value": "id"
},
v5 = {
  "kind": "Variable",
  "name": (v4/*: any*/)
},
v6 = [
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
      "value": "2"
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
  },
  {
    "kind": "VariableDefinition",
    "variable": (v5/*: any*/),
    "type": {
      "kind": "NonNullType",
      "type": {
        "kind": "NamedType",
        "name": {
          "kind": "Name",
          "value": "ID"
        }
      }
    }
  }
],
v7 = {
  "kind": "Name",
  "value": "node"
},
v8 = [
  {
    "kind": "Argument",
    "name": (v4/*: any*/),
    "value": (v5/*: any*/)
  }
],
v9 = {
  "kind": "Field",
  "name": {
    "kind": "Name",
    "value": "__typename"
  }
},
v10 = {
  "kind": "Name",
  "value": "ThreadReplies_thread_1G22uz"
},
v11 = {
  "kind": "FragmentSpread",
  "name": (v10/*: any*/)
},
v12 = {
  "kind": "Field",
  "name": (v4/*: any*/)
},
v13 = {
  "kind": "FragmentDefinition",
  "name": (v10/*: any*/),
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
      (v12/*: any*/),
      {
        "kind": "Field",
        "name": {
          "kind": "Name",
          "value": "replyWrapper"
        },
        "selectionSet": {
          "kind": "SelectionSet",
          "selections": [
            (v12/*: any*/),
            {
              "kind": "Field",
              "name": {
                "kind": "Name",
                "value": "replies"
              },
              "arguments": [
                {
                  "kind": "Argument",
                  "name": {
                    "kind": "Name",
                    "value": "first"
                  },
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
              "directives": [
                {
                  "kind": "Directive",
                  "name": {
                    "kind": "Name",
                    "value": "connection"
                  },
                  "arguments": [
                    {
                      "kind": "Argument",
                      "name": {
                        "kind": "Name",
                        "value": "key"
                      },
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
                    "name": {
                      "kind": "Name",
                      "value": "edges"
                    },
                    "selectionSet": {
                      "kind": "SelectionSet",
                      "selections": [
                        {
                          "kind": "Field",
                          "name": (v7/*: any*/),
                          "selectionSet": {
                            "kind": "SelectionSet",
                            "selections": [
                              (v12/*: any*/),
                              {
                                "kind": "Field",
                                "name": {
                                  "kind": "Name",
                                  "value": "text"
                                }
                              },
                              (v9/*: any*/)
                            ]
                          }
                        },
                        {
                          "kind": "Field",
                          "name": (v2/*: any*/)
                        }
                      ]
                    }
                  },
                  {
                    "kind": "Field",
                    "name": {
                      "kind": "Name",
                      "value": "pageInfo"
                    },
                    "selectionSet": {
                      "kind": "SelectionSet",
                      "selections": [
                        {
                          "kind": "Field",
                          "name": {
                            "kind": "Name",
                            "value": "hasNextPage"
                          }
                        },
                        {
                          "kind": "Field",
                          "name": {
                            "kind": "Name",
                            "value": "hasPreviousPage"
                          }
                        },
                        {
                          "kind": "Field",
                          "name": {
                            "kind": "Name",
                            "value": "endCursor"
                          }
                        },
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
};
return {
  "executionQueryDocument": {
    "kind": "Document",
    "definitions": [
      {
        "kind": "OperationDefinition",
        "operation": "query",
        "name": (v0/*: any*/),
        "variableDefinitions": (v6/*: any*/),
        "selectionSet": {
          "kind": "SelectionSet",
          "selections": [
            {
              "kind": "Field",
              "name": (v7/*: any*/),
              "arguments": (v8/*: any*/),
              "selectionSet": {
                "kind": "SelectionSet",
                "selections": [
                  (v9/*: any*/),
                  (v11/*: any*/),
                  (v12/*: any*/)
                ]
              }
            }
          ]
        }
      },
      (v13/*: any*/)
    ]
  },
  "watchQueryDocument": {
    "kind": "Document",
    "definitions": [
      {
        "kind": "OperationDefinition",
        "operation": "query",
        "name": (v0/*: any*/),
        "variableDefinitions": (v6/*: any*/),
        "selectionSet": {
          "kind": "SelectionSet",
          "selections": [
            {
              "kind": "Field",
              "name": (v7/*: any*/),
              "arguments": (v8/*: any*/),
              "selectionSet": {
                "kind": "SelectionSet",
                "selections": [
                  (v9/*: any*/),
                  (v11/*: any*/),
                  (v12/*: any*/),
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
                        {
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
      (v13/*: any*/)
    ]
  },
  "metadata": {
    "rootSelection": "node",
    "mainFragment": {
      "name": "ThreadReplies_thread_1G22uz",
      "typeCondition": "Thread"
    },
    "connection": {
      "selectionPath": [
        "replyWrapper",
        "replies"
      ],
      "forwardCountVariable": "count",
      "forwardCursorVariable": "cursor"
    }
  }
};
})();

export default documents;