// 🔥 Reuse API types (DO NOT redefine shapes)
export type {
  Return,
  ReturnItem,
  CreateReturnRequest,
  CreateReturnResponse,
  FetchReturnsResponse,
  FetchReturnItemsResponse,
  ApproveReturnResponse, // ✅ NEW
  DeleteReturnResponse,  // ✅ NEW
} from "@/api/returns/_types";