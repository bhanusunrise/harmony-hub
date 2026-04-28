/**
 * Re-export transaction-related API types.
 * This ensures hooks reuse API definitions without redefining shapes.
 */
export type {
  Transaction,
  CreateTransactionRequest,
  FetchTransactionsParams,
  FetchTransactionsResponse,
} from "@/api/transactions/_types";