// 🔥 Reuse API types (DO NOT redefine shapes)
export type {
  Return,
  ReturnItem,
  CreateReturnRequest,
  CreateReturnResponse,
  FetchReturnsResponse,
  FetchReturnItemsResponse,
  ApproveReturnResponse,
  DeleteReturnResponse,
  ReturnTransaction, // 🔥 NEW
  FetchReturnTransactionsResponse, // 🔥 NEW
} from "@/api/returns/_types";