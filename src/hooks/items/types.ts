// Description: Re-export API types to maintain a single source of truth.
export type {
  Item,
  CreateItemRequest,
  UpdateItemRequest,
  FetchItemsParams,
  FetchItemsResponse,
  DeleteItemResponse,
} from "@/api/items/_types";

// Description: Cart item structure used in billing or POS workflows.
export interface CartItem {
  itemId: string;
  name: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  unitName: string;
}