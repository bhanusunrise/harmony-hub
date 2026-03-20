import { cn } from "@/lib/utils";

type StatusVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

const statusMap: Record<string, StatusVariant> = {
  // Orders
  delivered: 'success',
  confirmed: 'info',
  shipped: 'info',
  pending: 'warning',
  cancelled: 'danger',
  // Inventory
  'in-stock': 'success',
  'low-stock': 'warning',
  'out-of-stock': 'danger',
  // Stock
  in: 'success',
  out: 'warning',
  transfer: 'info',
  // Billing
  paid: 'success',
  sent: 'info',
  draft: 'neutral',
  overdue: 'danger',
  // Returns
  refunded: 'success',
  approved: 'info',
  received: 'info',
  requested: 'warning',
  rejected: 'danger',
  // Users
  active: 'success',
  inactive: 'neutral',
  // Roles
  admin: 'danger',
  manager: 'info',
  staff: 'neutral',
};

const variantStyles: Record<StatusVariant, string> = {
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-destructive/10 text-destructive',
  info: 'bg-info/10 text-info',
  neutral: 'bg-muted text-muted-foreground',
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variant = statusMap[status] || 'neutral';
  const label = status.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <span className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
      variantStyles[variant],
      className
    )}>
      {label}
    </span>
  );
}
