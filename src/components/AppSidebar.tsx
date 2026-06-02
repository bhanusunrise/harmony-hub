import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Layers,
  Receipt,
  RotateCcw,
  BarChart3,
  Users,
  Wrench,
  Ruler,
  BoxIcon,
  ShoppingBag,
  Warehouse,
  UserCircle,
  LogOut,
  Handshake,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { title } from "process";
import { useEffect } from "react";

const mainNav = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Orders", url: "/orders", icon: ShoppingCart },
  { title: "Inventory", url: "/inventory", icon: Package },
  { title: "Stocks", url: "/stocks", icon: Layers },
  { title: "Warehouses", url: "/warehouses", icon: Warehouse },
  { title: "Suppliers", url: "/suppliers", icon: Handshake},
  { title: "Supplier Returns", url: "/supplier_returns", icon: RotateCcw},
  { title: "Accounts", url: "/accounts", icon: UserCircle},
  { title: "Transactions", url: "/transactions", icon: Receipt},
  { title: "Reports", url: "/reports", icon: BarChart3 },
];

const catalogNav = [
  { title: "Units", url: "/units", icon: Ruler },
  { title: "Items", url: "/items", icon: BoxIcon },
];

const billingNav = [
  { title: "Cart", url: "/cart", icon: ShoppingBag },
  { title: "Billing", url: "/billing", icon: Receipt },
  { title: "Returns", url: "/returns", icon: RotateCcw },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // 🔥 ROLE-BASED SYSTEM NAV
  const systemNav = [
    { title: "Reports", url: "/reports", icon: BarChart3 },
    ...(user?.role === "admin"
      ? [{ title: "Users", url: "/users", icon: Users }]
      : []),
  ];

  const navGroups = [
    { label: null, items: mainNav },
    { label: "Catalog", items: catalogNav },
    { label: "Billing", items: billingNav },
    { label: "System", items: systemNav },
  ];

  useEffect (() => {
    // 🔥 redirect to login if not authenticated
    console.log("User in sidebar:", user);
  })

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <div className="flex h-14 items-center gap-2.5 px-4 border-b border-sidebar-border">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary">
          <Wrench className="h-4 w-4 text-sidebar-primary-foreground" />
        </div>
        {!collapsed && (
          <span className="text-sm font-semibold text-sidebar-accent-foreground tracking-tight">
            Hardware Buddy
          </span>
        )}
      </div>

      <SidebarContent className="pt-2">
        {navGroups.map((group, gi) => (
          <SidebarGroup key={gi}>
            {group.label && !collapsed && (
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={
                        item.url === "/"
                          ? location.pathname === "/"
                          : location.pathname.startsWith(item.url)
                      }
                    >
                      <NavLink
                        to={item.url}
                        end={item.url === "/"}
                        className="gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                        activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        {!collapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* User footer */}
      <div className="mt-auto border-t border-sidebar-border p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={location.pathname === "/profile"}
            >
              <NavLink
                to="/profile"
                className="gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
              >
                <UserCircle className="h-4 w-4 shrink-0" />
                {!collapsed && (
                  <span className="truncate">
                    {user?.name ?? "Profile"}
                  </span>
                )}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout}>
              <LogOut className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Sign Out</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </div>
    </Sidebar>
  );
}