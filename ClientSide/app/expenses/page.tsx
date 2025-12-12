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
import {
  Plus,
  Search,
  Download,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  Receipt,
  Car,
  Utensils,
  Wifi,
  Briefcase,
  Home,
  ShoppingCart,
  Plane,
  FileText,
} from "lucide-react"

// Sample expense data
const expenses = [
  {
    id: "EXP-001",
    description: "Office supplies - Stationery",
    amount: 245.5,
    category: "Office Supplies",
    date: "2024-01-15",
    vendor: "Office Depot",
    status: "approved",
    receipt: true,
    paymentMethod: "Company Card",
  },
  {
    id: "EXP-002",
    description: "Client lunch meeting",
    amount: 89.75,
    category: "Meals & Entertainment",
    date: "2024-01-14",
    vendor: "Restaurant ABC",
    status: "pending",
    receipt: true,
    paymentMethod: "Personal Card",
  },
  {
    id: "EXP-003",
    description: "Software subscription - Adobe Creative",
    amount: 52.99,
    category: "Software",
    date: "2024-01-13",
    vendor: "Adobe Inc",
    status: "approved",
    receipt: false,
    paymentMethod: "Company Card",
  },
  {
    id: "EXP-004",
    description: "Business travel - Flight to NYC",
    amount: 450.0,
    category: "Travel",
    date: "2024-01-12",
    vendor: "Delta Airlines",
    status: "approved",
    receipt: true,
    paymentMethod: "Company Card",
  },
  {
    id: "EXP-005",
    description: "Internet service - Monthly",
    amount: 79.99,
    category: "Utilities",
    date: "2024-01-11",
    vendor: "Comcast",
    status: "rejected",
    receipt: true,
    paymentMethod: "Personal Card",
  },
]

const categories = [
  { name: "Office Supplies", icon: Briefcase, color: "bg-blue-100 text-blue-800" },
  { name: "Meals & Entertainment", icon: Utensils, color: "bg-green-100 text-green-800" },
  { name: "Travel", icon: Plane, color: "bg-purple-100 text-purple-800" },
  { name: "Software", icon: FileText, color: "bg-orange-100 text-orange-800" },
  { name: "Utilities", icon: Wifi, color: "bg-cyan-100 text-cyan-800" },
  { name: "Marketing", icon: ShoppingCart, color: "bg-pink-100 text-pink-800" },
  { name: "Vehicle", icon: Car, color: "bg-red-100 text-red-800" },
  { name: "Office Rent", icon: Home, color: "bg-indigo-100 text-indigo-800" },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "approved":
      return "bg-primary/10 text-primary border-primary/20"
    case "pending":
      return "bg-secondary/10 text-secondary-foreground border-secondary/20"
    case "rejected":
      return "bg-destructive/10 text-destructive border-destructive/20"
    default:
      return "bg-muted text-muted-foreground border-muted-foreground/20"
  }
}

const getCategoryIcon = (categoryName: string) => {
  const category = categories.find((cat) => cat.name === categoryName)
  return category ? category.icon : Receipt
}

export default function ExpensesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch =
      expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = categoryFilter === "all" || expense.category === categoryFilter
    const matchesStatus = statusFilter === "all" || expense.status === statusFilter

    return matchesSearch && matchesCategory && matchesStatus
  })

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const approvedAmount = filteredExpenses
    .filter((exp) => exp.status === "approved")
    .reduce((sum, expense) => sum + expense.amount, 0)
  const pendingAmount = filteredExpenses
    .filter((exp) => exp.status === "pending")
    .reduce((sum, expense) => sum + expense.amount, 0)
  const rejectedAmount = filteredExpenses
    .filter((exp) => exp.status === "rejected")
    .reduce((sum, expense) => sum + expense.amount, 0)

  // Category breakdown
  const categoryBreakdown = categories
    .map((category) => {
      const categoryExpenses = filteredExpenses.filter((exp) => exp.category === category.name)
      const total = categoryExpenses.reduce((sum, exp) => sum + exp.amount, 0)
      return {
        ...category,
        total,
        count: categoryExpenses.length,
      }
    })
    .filter((cat) => cat.count > 0)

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
                <h1 className="text-3xl font-bold text-foreground">Expenses</h1>
                <p className="text-muted-foreground mt-1">Track and manage your business expenses</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button size="sm" asChild>
                  <a href="/expenses/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Expense
                  </a>
                </Button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${totalAmount.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">{filteredExpenses.length} expenses</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Approved</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">${approvedAmount.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {filteredExpenses.filter((exp) => exp.status === "approved").length} expenses
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Pending</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-secondary">${pendingAmount.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {filteredExpenses.filter((exp) => exp.status === "pending").length} expenses
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Rejected</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">${rejectedAmount.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {filteredExpenses.filter((exp) => exp.status === "rejected").length} expenses
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Category Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Categories</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {categoryBreakdown.map((category) => {
                    const IconComponent = category.icon
                    return (
                      <div key={category.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`p-1.5 rounded-lg ${category.color}`}>
                            <IconComponent className="h-3 w-3" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{category.name}</p>
                            <p className="text-xs text-muted-foreground">{category.count} expenses</p>
                          </div>
                        </div>
                        <span className="text-sm font-medium">${category.total.toLocaleString()}</span>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              {/* Expenses List */}
              <Card className="lg:col-span-3">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Expense List</CardTitle>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search expenses..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 w-64"
                        />
                      </div>
                      <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          {categories.map((category) => (
                            <SelectItem key={category.name} value={category.name}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="approved">Approved</SelectItem>
                          <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Expense</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Vendor</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Receipt</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredExpenses.map((expense) => {
                        const IconComponent = getCategoryIcon(expense.category)
                        return (
                          <TableRow key={expense.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{expense.description}</p>
                                <p className="text-xs text-muted-foreground">{expense.id}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <IconComponent className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">{expense.category}</span>
                              </div>
                            </TableCell>
                            <TableCell className="font-medium">${expense.amount.toFixed(2)}</TableCell>
                            <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                            <TableCell>{expense.vendor}</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(expense.status)}>
                                {expense.status.charAt(0).toUpperCase() + expense.status.slice(1)}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {expense.receipt ? (
                                <Badge variant="outline" className="text-primary">
                                  <Receipt className="h-3 w-3 mr-1" />
                                  Yes
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="text-muted-foreground">
                                  No
                                </Badge>
                              )}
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
                                  <DropdownMenuItem asChild>
                                    <a href={`/expenses/${expense.id}`}>
                                      <Eye className="mr-2 h-4 w-4" />
                                      View Details
                                    </a>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem asChild>
                                    <a href={`/expenses/${expense.id}/edit`}>
                                      <Edit className="mr-2 h-4 w-4" />
                                      Edit Expense
                                    </a>
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  {expense.receipt && (
                                    <DropdownMenuItem>
                                      <Receipt className="mr-2 h-4 w-4" />
                                      View Receipt
                                    </DropdownMenuItem>
                                  )}
                                  <DropdownMenuItem>
                                    <Download className="mr-2 h-4 w-4" />
                                    Export
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
