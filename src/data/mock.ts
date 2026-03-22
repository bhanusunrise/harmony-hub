// Mock data for the hardware management system

export interface Order {
  id: string;
  supplier: string;
  items: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  expectedDelivery: string;
}

export interface Unit {
  id: string;
  name: string;
  abbreviation: string;
  type: 'length' | 'weight' | 'volume' | 'quantity' | 'area';
  description: string;
}

export interface Item {
  id: string;
  name: string;
  sku: string;
  category: string;
  unitId: string;
  unitName: string;
  unitPrice: number;
  description: string;
  status: 'active' | 'inactive';
}

export interface CartItem {
  itemId: string;
  name: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  unitName: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  minStock: number;
  location: string;
  unitPrice: number;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

export interface StockMovement {
  id: string;
  itemName: string;
  sku: string;
  type: 'in' | 'out' | 'transfer';
  quantity: number;
  from: string;
  to: string;
  date: string;
  performedBy: string;
}

export interface Invoice {
  id: string;
  customer: string;
  items: number;
  total: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  issueDate: string;
  dueDate: string;
}

export interface Return {
  id: string;
  orderId: string;
  customer: string;
  item: string;
  reason: string;
  status: 'requested' | 'approved' | 'received' | 'refunded' | 'rejected';
  date: string;
  amount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
  department: string;
  status: 'active' | 'inactive';
  lastActive: string;
}

export const units: Unit[] = [
  { id: 'UNT-001', name: 'Piece', abbreviation: 'pcs', type: 'quantity', description: 'Individual pieces or units' },
  { id: 'UNT-002', name: 'Kilogram', abbreviation: 'kg', type: 'weight', description: 'Metric weight unit' },
  { id: 'UNT-003', name: 'Meter', abbreviation: 'm', type: 'length', description: 'Metric length unit' },
  { id: 'UNT-004', name: 'Liter', abbreviation: 'L', type: 'volume', description: 'Metric volume unit' },
  { id: 'UNT-005', name: 'Square Meter', abbreviation: 'm²', type: 'area', description: 'Metric area unit' },
  { id: 'UNT-006', name: 'Foot', abbreviation: 'ft', type: 'length', description: 'Imperial length unit' },
  { id: 'UNT-007', name: 'Box', abbreviation: 'box', type: 'quantity', description: 'Box packaging unit' },
  { id: 'UNT-008', name: 'Roll', abbreviation: 'roll', type: 'quantity', description: 'Roll packaging unit' },
];

export const items: Item[] = [
  { id: 'ITM-001', name: 'Cordless Drill 18V', sku: 'BOS-CD18V', category: 'Power Tools', unitId: 'UNT-001', unitName: 'Piece', unitPrice: 189.99, description: 'Professional grade cordless drill', status: 'active' },
  { id: 'ITM-002', name: 'Angle Grinder 9"', sku: 'HIL-AG9', category: 'Power Tools', unitId: 'UNT-001', unitName: 'Piece', unitPrice: 245.00, description: 'Heavy-duty angle grinder', status: 'active' },
  { id: 'ITM-003', name: 'Safety Helmet Type II', sku: 'STN-SH2', category: 'Safety Gear', unitId: 'UNT-001', unitName: 'Piece', unitPrice: 34.50, description: 'OSHA compliant safety helmet', status: 'active' },
  { id: 'ITM-004', name: 'Hex Bolt M12x80', sku: 'FST-HB12', category: 'Fasteners', unitId: 'UNT-007', unitName: 'Box', unitPrice: 22.50, description: 'Stainless steel hex bolts, box of 50', status: 'active' },
  { id: 'ITM-005', name: 'Circular Saw Blade 7"', sku: 'MAK-CSB7', category: 'Accessories', unitId: 'UNT-001', unitName: 'Piece', unitPrice: 42.00, description: 'Carbide-tipped saw blade', status: 'active' },
  { id: 'ITM-006', name: 'Welding Rods E7018', sku: 'MIL-WR18', category: 'Welding', unitId: 'UNT-002', unitName: 'Kilogram', unitPrice: 28.00, description: 'Low hydrogen welding electrodes', status: 'active' },
  { id: 'ITM-007', name: 'Cable Tie 300mm', sku: 'DEW-CT30', category: 'Electrical', unitId: 'UNT-007', unitName: 'Box', unitPrice: 6.00, description: 'Nylon cable ties, box of 100', status: 'active' },
  { id: 'ITM-008', name: 'PVC Pipe 4" x 10ft', sku: 'STN-PV410', category: 'Plumbing', unitId: 'UNT-006', unitName: 'Foot', unitPrice: 1.875, description: 'Schedule 40 PVC pipe', status: 'inactive' },
];

export const orders: Order[] = [
  { id: 'ORD-1042', supplier: 'Bosch Industrial', items: 24, total: 18450, status: 'delivered', date: '2024-03-01', expectedDelivery: '2024-03-08' },
  { id: 'ORD-1043', supplier: 'Hilti Corporation', items: 12, total: 9320, status: 'shipped', date: '2024-03-05', expectedDelivery: '2024-03-12' },
  { id: 'ORD-1044', supplier: 'Makita Tools', items: 36, total: 27150, status: 'confirmed', date: '2024-03-08', expectedDelivery: '2024-03-18' },
  { id: 'ORD-1045', supplier: 'DeWalt Inc.', items: 8, total: 6780, status: 'pending', date: '2024-03-10', expectedDelivery: '2024-03-20' },
  { id: 'ORD-1046', supplier: 'Stanley Works', items: 42, total: 31200, status: 'pending', date: '2024-03-11', expectedDelivery: '2024-03-21' },
  { id: 'ORD-1047', supplier: 'Milwaukee Tool', items: 15, total: 12890, status: 'cancelled', date: '2024-03-02', expectedDelivery: '2024-03-09' },
  { id: 'ORD-1048', supplier: 'Festool GmbH', items: 6, total: 8945, status: 'delivered', date: '2024-02-25', expectedDelivery: '2024-03-04' },
];

export const inventoryItems: InventoryItem[] = [
  { id: 'INV-001', name: 'Cordless Drill 18V', sku: 'BOS-CD18V', category: 'Power Tools', quantity: 145, minStock: 20, location: 'Warehouse A', unitPrice: 189.99, status: 'in-stock' },
  { id: 'INV-002', name: 'Angle Grinder 9"', sku: 'HIL-AG9', category: 'Power Tools', quantity: 8, minStock: 15, location: 'Warehouse A', unitPrice: 245.00, status: 'low-stock' },
  { id: 'INV-003', name: 'Safety Helmet Type II', sku: 'STN-SH2', category: 'Safety Gear', quantity: 320, minStock: 50, location: 'Warehouse B', unitPrice: 34.50, status: 'in-stock' },
  { id: 'INV-004', name: 'Hex Bolt M12x80', sku: 'FST-HB12', category: 'Fasteners', quantity: 0, minStock: 500, location: 'Warehouse C', unitPrice: 0.45, status: 'out-of-stock' },
  { id: 'INV-005', name: 'Circular Saw Blade 7"', sku: 'MAK-CSB7', category: 'Accessories', quantity: 67, minStock: 30, location: 'Warehouse A', unitPrice: 42.00, status: 'in-stock' },
  { id: 'INV-006', name: 'Welding Rods E7018', sku: 'MIL-WR18', category: 'Welding', quantity: 12, minStock: 25, location: 'Warehouse B', unitPrice: 28.00, status: 'low-stock' },
  { id: 'INV-007', name: 'Cable Tie 300mm', sku: 'DEW-CT30', category: 'Electrical', quantity: 2400, minStock: 200, location: 'Warehouse C', unitPrice: 0.12, status: 'in-stock' },
  { id: 'INV-008', name: 'PVC Pipe 4" x 10ft', sku: 'STN-PV410', category: 'Plumbing', quantity: 85, minStock: 20, location: 'Warehouse D', unitPrice: 18.75, status: 'in-stock' },
];

export const stockMovements: StockMovement[] = [
  { id: 'SM-301', itemName: 'Cordless Drill 18V', sku: 'BOS-CD18V', type: 'in', quantity: 50, from: 'Bosch Industrial', to: 'Warehouse A', date: '2024-03-10', performedBy: 'Marcus Chen' },
  { id: 'SM-302', itemName: 'Safety Helmet Type II', sku: 'STN-SH2', type: 'out', quantity: 25, from: 'Warehouse B', to: 'Site Alpha', date: '2024-03-10', performedBy: 'Rita Patel' },
  { id: 'SM-303', itemName: 'Angle Grinder 9"', sku: 'HIL-AG9', type: 'transfer', quantity: 5, from: 'Warehouse A', to: 'Warehouse B', date: '2024-03-09', performedBy: 'James Okoro' },
  { id: 'SM-304', itemName: 'Circular Saw Blade 7"', sku: 'MAK-CSB7', type: 'out', quantity: 10, from: 'Warehouse A', to: 'Site Beta', date: '2024-03-09', performedBy: 'Sarah Lindqvist' },
  { id: 'SM-305', itemName: 'Hex Bolt M12x80', sku: 'FST-HB12', type: 'in', quantity: 1000, from: 'Festool GmbH', to: 'Warehouse C', date: '2024-03-08', performedBy: 'Marcus Chen' },
  { id: 'SM-306', itemName: 'Welding Rods E7018', sku: 'MIL-WR18', type: 'out', quantity: 8, from: 'Warehouse B', to: 'Site Gamma', date: '2024-03-08', performedBy: 'Rita Patel' },
];

export const invoices: Invoice[] = [
  { id: 'INV-2401', customer: 'BuildRight Construction', items: 12, total: 14580, status: 'paid', issueDate: '2024-02-15', dueDate: '2024-03-15' },
  { id: 'INV-2402', customer: 'Metro Plumbing Co.', items: 5, total: 3420, status: 'overdue', issueDate: '2024-02-01', dueDate: '2024-03-01' },
  { id: 'INV-2403', customer: 'Apex Engineering', items: 28, total: 42100, status: 'sent', issueDate: '2024-03-05', dueDate: '2024-04-05' },
  { id: 'INV-2404', customer: 'Northwind Electrical', items: 8, total: 6750, status: 'draft', issueDate: '2024-03-10', dueDate: '2024-04-10' },
  { id: 'INV-2405', customer: 'Summit Welding Ltd.', items: 15, total: 11200, status: 'paid', issueDate: '2024-02-20', dueDate: '2024-03-20' },
  { id: 'INV-2406', customer: 'Harbor Marine Services', items: 3, total: 2180, status: 'sent', issueDate: '2024-03-08', dueDate: '2024-04-08' },
];

export const returns: Return[] = [
  { id: 'RET-081', orderId: 'ORD-1038', customer: 'BuildRight Construction', item: 'Cordless Drill 18V', reason: 'Defective motor', status: 'refunded', date: '2024-03-05', amount: 189.99 },
  { id: 'RET-082', orderId: 'ORD-1040', customer: 'Metro Plumbing Co.', item: 'PVC Pipe 4" x 10ft', reason: 'Wrong specification', status: 'approved', date: '2024-03-08', amount: 93.75 },
  { id: 'RET-083', orderId: 'ORD-1041', customer: 'Apex Engineering', item: 'Angle Grinder 9"', reason: 'Damaged in transit', status: 'received', date: '2024-03-09', amount: 245.00 },
  { id: 'RET-084', orderId: 'ORD-1042', customer: 'Northwind Electrical', item: 'Cable Tie 300mm', reason: 'Excess quantity', status: 'requested', date: '2024-03-10', amount: 24.00 },
  { id: 'RET-085', orderId: 'ORD-1039', customer: 'Summit Welding Ltd.', item: 'Welding Rods E7018', reason: 'Quality issue', status: 'rejected', date: '2024-03-06', amount: 56.00 },
];

export const users: User[] = [
  { id: 'USR-01', name: 'Marcus Chen', email: 'marcus.chen@hardwareops.com', role: 'admin', department: 'Operations', status: 'active', lastActive: '2024-03-11' },
  { id: 'USR-02', name: 'Rita Patel', email: 'rita.patel@hardwareops.com', role: 'manager', department: 'Warehouse', status: 'active', lastActive: '2024-03-11' },
  { id: 'USR-03', name: 'James Okoro', email: 'james.okoro@hardwareops.com', role: 'staff', department: 'Inventory', status: 'active', lastActive: '2024-03-10' },
  { id: 'USR-04', name: 'Sarah Lindqvist', email: 'sarah.lindqvist@hardwareops.com', role: 'manager', department: 'Procurement', status: 'active', lastActive: '2024-03-11' },
  { id: 'USR-05', name: 'David Kowalski', email: 'david.kowalski@hardwareops.com', role: 'staff', department: 'Billing', status: 'inactive', lastActive: '2024-02-28' },
  { id: 'USR-06', name: 'Amara Diallo', email: 'amara.diallo@hardwareops.com', role: 'staff', department: 'Warehouse', status: 'active', lastActive: '2024-03-09' },
];

export const dashboardStats = {
  totalOrders: 147,
  pendingOrders: 23,
  totalInventoryValue: 284500,
  lowStockItems: 4,
  monthlyRevenue: 89340,
  revenueChange: 12.4,
  openReturns: 3,
  activeUsers: 5,
};

export const revenueData = [
  { month: 'Sep', revenue: 62400 },
  { month: 'Oct', revenue: 71800 },
  { month: 'Nov', revenue: 58200 },
  { month: 'Dec', revenue: 84100 },
  { month: 'Jan', revenue: 76500 },
  { month: 'Feb', revenue: 79600 },
  { month: 'Mar', revenue: 89340 },
];

export const categoryData = [
  { name: 'Power Tools', value: 42 },
  { name: 'Safety Gear', value: 18 },
  { name: 'Fasteners', value: 15 },
  { name: 'Electrical', value: 12 },
  { name: 'Plumbing', value: 8 },
  { name: 'Other', value: 5 },
];
