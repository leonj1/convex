import { GenericMutationCtx, GenericQueryCtx } from "convex/server";

export const mutation: any;
export const query: any;
export const action: any;
export const internalMutation: any;
export const internalQuery: any;
export const internalAction: any;

export type QueryCtx = GenericQueryCtx<any>;
export type MutationCtx = GenericMutationCtx<any>;