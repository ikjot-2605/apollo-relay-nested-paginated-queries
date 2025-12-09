// @apollo-react-relay-duct-tape
/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { FragmentRefs } from "@graphitation/apollo-react-relay-duct-tape";
export type ThreadReplies_thread = {
    readonly id: string;
    readonly replyWrapper: {
        readonly id: string;
        readonly replies: {
            readonly edges: ReadonlyArray<{
                readonly node: {
                    readonly id: string;
                    readonly text: string;
                } | null;
            }>;
            readonly pageInfo: {
                readonly hasNextPage: boolean;
                readonly hasPreviousPage: boolean;
                readonly endCursor: string | null;
                readonly startCursor: string | null;
            };
        };
    };
    readonly " $fragmentType": "ThreadReplies_thread";
};
export type ThreadReplies_thread$data = ThreadReplies_thread;
export type ThreadReplies_thread$key = {
    readonly " $data"?: ThreadReplies_thread$data | undefined;
    readonly " $fragmentSpreads": FragmentRefs<"ThreadReplies_thread">;
};


import { documents } from "./ThreadRepliesPaginationQuery.graphql";
export default documents;