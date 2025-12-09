// @apollo-react-relay-duct-tape
/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { FragmentRefs } from "@graphitation/apollo-react-relay-duct-tape";
export type ThreadsList_query = {
    readonly threads: {
        readonly edges: ReadonlyArray<{
            readonly node: {
                readonly id: string;
                readonly title: string;
                readonly " $fragmentSpreads": FragmentRefs<"ThreadReplies_thread">;
            } | null;
        }>;
    };
    readonly " $fragmentType": "ThreadsList_query";
};
export type ThreadsList_query$data = ThreadsList_query;
export type ThreadsList_query$key = {
    readonly " $data"?: ThreadsList_query$data | undefined;
    readonly " $fragmentSpreads": FragmentRefs<"ThreadsList_query">;
};


import { documents } from "./ThreadsListPaginationQuery.graphql";
export default documents;