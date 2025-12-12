"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Plus, Search, Edit, Trash2, MoreHorizontal, TrendingUp, TrendingDown } from "lucide-react"

const accounts = [
  {
    code: "1000",
    name: "Cash",
    type: "Asset",
    subtype: "Current Asset",
    balance: 2454.5,
    status: "active",
    description: "Company checking account",
  },
  {
    code: "1200",
    name: "Accounts Receivable",
    type: "Asset",
    subtype: "Current Asset",
    balance: 2800,
    status: "active",
    description: "Money owed by customers",
  },
  {
    code: "1300",
    name: "Inventory",
    type: "Asset",
    subtype: "Current Asset",
    balance: 15000,
    status: "active",
    description: "Products for sale",
  },
  {
    code: "1500",
    name: "Equipment",
    type: "Asset",
    subtype: "Fixed Asset",
    balance: 25000,
    status: "active",
    description: "Office equipment and machinery",
  },
  {
    code: "2000",
    name: "Accounts Payable",
    type: "Liability",
    subtype: "Current Liability",
    balance: -3200,
    status: "active",
    description: "Money owed to suppliers",
  },
  {
    code: "2100",
    name: "Notes Payable",
    type: "Liability",
    subtype: "Long-term Liability",
    balance: -15000,
    status: "active",
    description: "Bank loans and notes",
  },
  {
    code: "3000",
    name: "Owner's Equity",
    type: "Equity",
    subtype: "Owner's Equity",
    balance: -20000,
    status: "active",
    description: "Owner's investment in business",
  },
  {
    code: "4000",
    name: "Service Revenue",
    type: "Revenue",
    subtype: "Operating Revenue",
    balance: -8500,
    status: "active",
    description: "Revenue from services provided",
  },
  {
    code: "4100",
    name: "Sales Revenue",
    type: "Revenue",
    subtype: "Operating Revenue",
    balance: -12000,
    status: "active",
    description: "Revenue from product sales",
  },
  {
    code: "5000",
    name: "Cost of Goods Sold",
    type: "Expense",
    subtype: "Cost of Sales",
    balance: 6000,
    status: "active",
    description: "Direct costs of products sold",
  },
  {
    code: "5100",
    name: "Office Supplies",
    type: "Expense",
    subtype: "Operating Expense",
    balance: 245.5,
    status: "active",
    description: "Office supplies and materials",
  },
  {
    code: "5200",
    name: "Rent Expense",
    type: "Expense",
    subtype: "Operating Expense",
    balance: 2500,
    status: "active",
    description: "Monthly office rent",
  },
]

const getTypeColor = (type: string) => {
  switch (type) {
    case "Asset":
      return "bg-primary/10 text-primary border-primary/20"
    case "Liability":
      return "bg-destructive/10 text-destructive border-destructive/20"
    case "Equity":
      return "bg-secondary/10 text-secondary-foreground border-secondary/20"
    case "Revenue":
      return "bg-accent/10 text-accent-foreground border-accent/20"
    case "Expense":
      return "bg-muted text-muted-foreground border-muted-foreground/20"
    default:
      return "bg-muted text-muted-foreground border-muted-foreground/20"
  }
}

export default function ChartOfAccountsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")

  const filteredAccounts = accounts.filter((account) => {
    const matchesSearch =
      account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = typeFilter === "all" || account.type === typeFilter

    return matchesSearch && matchesType
  })

  // Calculate totals by type
  const totals = {
    assets: accounts.filter((acc) => acc.type === "Asset").reduce((sum, acc) => sum + Math.abs(acc.balance), 0),
    liabilities: accounts
      .filter((acc) => acc.type === "Liability")
      .reduce((sum, acc) => sum + Math.abs(acc.balance), 0),
    equity: accounts.filter((acc) => acc.type === "Equity").reduce((sum, acc) => sum + Math.abs(acc.balance), 0),
    revenue: accounts.filter((acc) => acc.type === "Revenue").reduce((sum, acc) => sum + Math.abs(acc.balance), 0),
    expenses: accounts.filter((acc) => acc.type === "Expense").reduce((sum, acc) => sum + Math.abs(acc.balance), 0),
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Chart of Accounts</h1>
                <p className="text-muted-foreground mt-1">Manage your accounting structure and account balances</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  Import Accounts
                </Button>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Account
                </Button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Assets</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">${totals.assets.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {accounts.filter((acc) => acc.type === "Asset").length} accounts
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Liabilities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">${totals.liabilities.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {accounts.filter((acc) => acc.type === "Liability").length} accounts
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Equity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-secondary">${totals.equity.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {accounts.filter((acc) => acc.type === "Equity").length} accounts
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-accent">${totals.revenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {accounts.filter((acc) => acc.type === "Revenue").length} accounts
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Expenses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${totals.expenses.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {accounts.filter((acc) => acc.type === "Expense").length} accounts
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Accounts Table */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Account List</CardTitle>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search accounts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Account Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="Asset">Assets</SelectItem>
                        <SelectItem value="Liability">Liabilities</SelectItem>
                        <SelectItem value="Equity">Equity</SelectItem>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="Expense">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Account Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Subtype</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Balance</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAccounts.map((account) => (
                      <TableRow key={account.code}>
                        <TableCell className="font-medium">{account.code}</TableCell>
                        <TableCell className="font-medium">{account.name}</TableCell>
                        <TableCell>
                          <Badge className={getTypeColor(account.type)}>{account.type}</Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">{account.subtype}</TableCell>
                        <TableCell className="max-w-xs truncate text-sm text-muted-foreground">
                          {account.description}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <span
                              className={`font-medium ${account.balance >= 0 ? "text-primary" : "text-destructive"}`}
                            >
                              ${Math.abs(account.balance).toLocaleString()}
                            </span>
                            {account.balance >= 0 ? (
                              <TrendingUp className="h-3 w-3 text-primary" />
                            ) : (
                              <TrendingDown className="h-3 w-3 text-destructive" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={account.status === "active" ? "default" : "secondary"}>
                            {account.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Account
                              </DropdownMenuItem>
                              <DropdownMenuItem>View Transactions</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>Deactivate</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
