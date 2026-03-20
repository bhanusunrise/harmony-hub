import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { dashboardStats, orders, revenueData } from "@/data/mock";
import { ShoppingCart, Package, DollarSign, AlertTriangle, RotateCcw, Users } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { Order } from "@/data/mock";

const recentOrderCols: Column<Order>[] = [
  { key: 'id', header: 'Order ID', render: (o) => <span className="font-medium text-foreground">{o.id}</span> },
  { key: 'supplier', header: 'Supplier' },
  { key: 'items', header: 'Items', className: 'text-right' },
  { key: 'total', header: 'Total', className: 'text-right', render: (o) => <span className="tabular-nums">${o.total.toLocaleString()}</span> },
  { key: 'status', header: 'Status', render: (o) => <StatusBadge status={o.status} /> },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="Dashboard" description="Overview of your hardware operations" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
        <StatCard title="Total Orders" value={dashboardStats.totalOrders} icon={ShoppingCart} />
        <StatCard title="Pending Orders" value={dashboardStats.pendingOrders} icon={AlertTriangle} />
        <StatCard title="Monthly Revenue" value={`$${dashboardStats.monthlyRevenue.toLocaleString()}`} change={dashboardStats.revenueChange} icon={DollarSign} />
        <StatCard title="Inventory Value" value={`$${dashboardStats.totalInventoryValue.toLocaleString()}`} icon={Package} />
        <StatCard title="Open Returns" value={dashboardStats.openReturns} icon={RotateCcw} />
        <StatCard title="Active Users" value={dashboardStats.activeUsers} icon={Users} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 rounded-lg border bg-card p-5 shadow-card animate-reveal-up" style={{ animationDelay: '200ms' }}>
          <h2 className="text-sm font-medium text-muted-foreground mb-4">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={revenueData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215, 12%, 50%)' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215, 12%, 50%)' }} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="hsl(210, 18%, 30%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 rounded-lg border bg-card p-5 shadow-card animate-reveal-up" style={{ animationDelay: '300ms' }}>
          <h2 className="text-sm font-medium text-muted-foreground mb-4">Quick Actions</h2>
          <div className="space-y-2.5">
            {[
              { label: 'New Order', desc: 'Create supplier order', icon: ShoppingCart },
              { label: 'Add Inventory', desc: 'Register new items', icon: Package },
              { label: 'Create Invoice', desc: 'Bill a customer', icon: DollarSign },
              { label: 'Process Return', desc: 'Handle a return', icon: RotateCcw },
            ].map((action) => (
              <button
                key={action.label}
                className="w-full flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-all duration-150 hover:shadow-card-hover hover:border-primary/20 active:scale-[0.98]"
              >
                <div className="rounded-md bg-muted p-2">
                  <action.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{action.label}</p>
                  <p className="text-xs text-muted-foreground">{action.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-3">Recent Orders</h2>
        <DataTable data={orders.slice(0, 5)} columns={recentOrderCols} />
      </div>
    </div>
  );
}
