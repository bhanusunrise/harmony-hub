import { PageHeader } from "@/components/PageHeader";
import { revenueData, categoryData, dashboardStats } from "@/data/mock";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";

const PIE_COLORS = [
  'hsl(210, 18%, 30%)',
  'hsl(25, 95%, 53%)',
  'hsl(152, 60%, 40%)',
  'hsl(205, 78%, 50%)',
  'hsl(38, 92%, 50%)',
  'hsl(215, 12%, 70%)',
];

export default function Reports() {
  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader title="Reports" description="Analytics and business insights" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-lg border bg-card p-5 shadow-card animate-reveal-up">
          <h2 className="text-sm font-medium text-muted-foreground mb-4">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={revenueData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215, 12%, 50%)' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215, 12%, 50%)' }} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="hsl(210, 18%, 30%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border bg-card p-5 shadow-card animate-reveal-up" style={{ animationDelay: '80ms' }}>
          <h2 className="text-sm font-medium text-muted-foreground mb-4">Inventory by Category</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" paddingAngle={3}>
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 rounded-lg border bg-card p-5 shadow-card animate-reveal-up" style={{ animationDelay: '160ms' }}>
          <h2 className="text-sm font-medium text-muted-foreground mb-4">Key Metrics Summary</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { label: 'Total Orders', value: dashboardStats.totalOrders },
              { label: 'Inventory Value', value: `$${dashboardStats.totalInventoryValue.toLocaleString()}` },
              { label: 'Monthly Revenue', value: `$${dashboardStats.monthlyRevenue.toLocaleString()}` },
              { label: 'Low Stock Items', value: dashboardStats.lowStockItems },
            ].map((m) => (
              <div key={m.label} className="text-center">
                <p className="text-2xl font-semibold tabular-nums text-foreground">{m.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
