"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  LayoutDashboard,
  FileText,
  Receipt,
  CreditCard,
  Building2,
  BarChart3,
  Users,
  Calculator,
  Target,
  Settings,
  ChevronLeft,
  ChevronRight,
  Wallet,
  TrendingUp,
  PieChart,
  FileSpreadsheet,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard, current: false },
  { name: "Invoices", href: "/invoices", icon: FileText, current: false },
  { name: "Expenses", href: "/expenses", icon: Receipt, current: false },
  { name: "Transactions", href: "/transactions", icon: CreditCard, current: false },
  { name: "Banking", href: "/banking", icon: Building2, current: false },
  { name: "Reports", href: "/reports", icon: BarChart3, current: false },
  { name: "Payroll", href: "/payroll", icon: Users, current: false },
  { name: "Budgets", href: "/budgets", icon: Target, current: false },
  { name: "Analytics", href: "/analytics", icon: TrendingUp, current: false },
]

const quickLinks = [
  { name: "Chart of Accounts", href: "/chart-of-accounts", icon: PieChart },
  { name: "Profit & Loss", href: "/reports/profit-loss", icon: Calculator },
  { name: "Balance Sheet", href: "/reports/balance-sheet", icon: FileSpreadsheet },
  { name: "Cash Flow", href: "/reports/cash-flow", icon: Wallet },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  const getCurrentPage = () => {
    if (typeof window !== "undefined") {
      const pathname = window.location.pathname
      if (pathname === "/") return "Dashboard"
      if (pathname.startsWith("/invoices")) return "Invoices"
      if (pathname.startsWith("/expenses")) return "Expenses"
      if (pathname.startsWith("/transactions")) return "Transactions"
      if (pathname.startsWith("/banking")) return "Banking"
      if (pathname.startsWith("/reports")) return "Reports"
      if (pathname.startsWith("/payroll")) return "Payroll"
      if (pathname.startsWith("/budgets")) return "Budgets"
      if (pathname.startsWith("/analytics")) return "Analytics"
    }
    return "Dashboard"
  }

  const currentPage = getCurrentPage()

  return (
    <div
      className={cn(
        "flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "w-16" : "w-64",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Calculator className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-sidebar-foreground">AccounTech</span>
          </div>
        )}
        <Button variant="ghost" size="sm" onClick={() => setCollapsed(!collapsed)} className="h-8 w-8 p-0">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="flex-1">
        {/* Main Navigation */}
        <div className="p-4 space-y-2">
          {!collapsed && (
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Main Menu</p>
          )}
          {navigation.map((item) => (
            <Button
              key={item.name}
              variant={item.name === currentPage ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                collapsed && "justify-center px-2",
                item.name === currentPage && "bg-sidebar-accent text-sidebar-accent-foreground",
              )}
              asChild
            >
              <a href={item.href}>
                <item.icon className="h-4 w-4 flex-shrink-0" />
                {!collapsed && <span>{item.name}</span>}
              </a>
            </Button>
          ))}
        </div>

        {/* Quick Links */}
        {!collapsed && (
          <div className="p-4 space-y-2 border-t border-sidebar-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Quick Links</p>
            {quickLinks.map((item) => (
              <Button key={item.name} variant="ghost" className="w-full justify-start gap-3 text-sm" asChild>
                <a href={item.href}>
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  <span>{item.name}</span>
                </a>
              </Button>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Settings */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className={cn("w-full justify-start gap-3", collapsed && "justify-center px-2")}
          asChild
        >
          <a href="/settings">
            <Settings className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span>Settings</span>}
          </a>
        </Button>
      </div>
    </div>
  )
}
