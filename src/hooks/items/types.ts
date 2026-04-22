// Reuse API types (DO NOT redefine shapes)
export type {
  Item,
  CreateItemRequest,
  UpdateItemRequest,
  FetchItemsParams,
  FetchItemsResponse,
  DeleteItemResponse,
} from "@/api/items/_types";

export interface CartItem {
  itemId: string;
  name: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  unitName: string;
}