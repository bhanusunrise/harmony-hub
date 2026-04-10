// ✅ Reuse API types (DO NOT redefine)
export type {
  SupplierOrder,
  CreateSupplierOrderRequest,
  FetchSupplierOrdersParams,
  FetchSupplierOrdersResponse,
  DeleteSupplierOrderResponse,
  UpdateSupplierOrderRequest,
  PaySupplierOrderRequest,        // ✅ NEW
  PaySupplierOrderResponse,       // ✅ NEW
  SupplierOrderPayment,          // ✅ NEW
} from "@/api/supplier_orders/_types";