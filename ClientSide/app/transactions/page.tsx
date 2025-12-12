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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  ArrowUpDown,
  TrendingUp,
  TrendingDown,
  Calculator,
} from "lucide-react"

// Sample transaction data
const transactions = [
  {
    id: "TXN-001",
    date: "2024-01-15",
    description: "Payment from ABC Corp - Invoice INV-001",
    reference: "INV-001",
    type: "income",
    entries: [
      { account: "Accounts Receivable", accountCode: "1200", debit: 0, credit: 5200 },
      { account: "Cash", accountCode: "1000", debit: 5200, credit: 0 },
    ],
    total: 5200,
    status: "posted",
  },
  {
    id: "TXN-002",
    date: "2024-01-14",
    description: "Office supplies purchase",
    reference: "EXP-001",
    type: "expense",
    entries: [
      { account: "Office Supplies", accountCode: "5100", debit: 245.5, credit: 0 },
      { account: "Cash", accountCode: "1000", debit: 0, credit: 245.5 },
    ],
    total: 245.5,
    status: "posted",
  },
  {
    id: "TXN-003",
    date: "2024-01-13",
    description: "Monthly rent payment",
    reference: "RENT-JAN",
    type: "expense",
    entries: [
      { account: "Rent Expense", accountCode: "5200", debit: 2500, credit: 0 },
      { account: "Cash", accountCode: "1000", debit: 0, credit: 2500 },
    ],
    total: 2500,
    status: "posted",
  },
  {
    id: "TXN-004",
    date: "2024-01-12",
    description: "Service revenue - Consulting",
    reference: "INV-002",
    type: "income",
    entries: [
      { account: "Accounts Receivable", accountCode: "1200", debit: 2800, credit: 0 },
      { account: "Service Revenue", accountCode: "4000", debit: 0, credit: 2800 },
    ],
    total: 2800,
    status: "draft",
  },
]

const getTypeColor = (type: string) => {
  switch (type) {
    case "income":
      return "bg-primary/10 text-primary border-primary/20"
    case "expense":
      return "bg-destructive/10 text-destructive border-destructive/20"
    case "transfer":
      return "bg-secondary/10 text-secondary-foreground border-secondary/20"
    default:
      return "bg-muted text-muted-foreground border-muted-foreground/20"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "posted":
      return "bg-primary/10 text-primary border-primary/20"
    case "draft":
      return "bg-secondary/10 text-secondary-foreground border-secondary/20"
    case "pending":
      return "bg-accent/10 text-accent-foreground border-accent/20"
    default:
      return "bg-muted text-muted-foreground border-muted-foreground/20"
  }
}

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [activeTab, setActiveTab] = useState("transactions")

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.reference.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = typeFilter === "all" || transaction.type === typeFilter
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter

    return matchesSearch && matchesType && matchesStatus
  })

  const totalDebits = transactions.flatMap((t) => t.entries).reduce((sum, entry) => sum + entry.debit, 0)
  const totalCredits = transactions.flatMap((t) => t.entries).reduce((sum, entry) => sum + entry.credit, 0)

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
                <h1 className="text-3xl font-bold text-foreground">Transactions & General Ledger</h1>
                <p className="text-muted-foreground mt-1">Manage journal entries and view account balances</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" asChild>
                  <a href="/chart-of-accounts">
                    <Calculator className="h-4 w-4 mr-2" />
                    Chart of Accounts
                  </a>
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button size="sm" asChild>
                  <a href="/transactions/new">
                    <Plus className="h-4 w-4 mr-2" />
                    New Entry
                  </a>
                </Button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{filteredTransactions.length}</div>
                  <p className="text-xs text-muted-foreground">Journal entries</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Debits</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">${totalDebits.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">All debit entries</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-secondary">${totalCredits.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">All credit entries</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Balance Check</CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className={`text-2xl font-bold ${totalDebits === totalCredits ? "text-primary" : "text-destructive"}`}
                  >
                    {totalDebits === totalCredits ? "Balanced" : "Unbalanced"}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Diff: ${Math.abs(totalDebits - totalCredits).toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="transactions">Journal Entries</TabsTrigger>
                <TabsTrigger value="ledger">General Ledger</TabsTrigger>
              </TabsList>

              <TabsContent value="transactions" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Journal Entries</CardTitle>
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Search transactions..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 w-64"
                          />
                        </div>
                        <Select value={typeFilter} onValueChange={setTypeFilter}>
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Types</SelectItem>
                            <SelectItem value="income">Income</SelectItem>
                            <SelectItem value="expense">Expense</SelectItem>
                            <SelectItem value="transfer">Transfer</SelectItem>
                          </SelectContent>
                        </Select>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="posted">Posted</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Transaction #</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Reference</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredTransactions.map((transaction) => (
                          <TableRow key={transaction.id}>
                            <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                            <TableCell className="font-medium">
                              <a href={`/transactions/${transaction.id}`} className="text-primary hover:underline">
                                {transaction.id}
                              </a>
                            </TableCell>
                            <TableCell className="max-w-xs truncate">{transaction.description}</TableCell>
                            <TableCell>{transaction.reference}</TableCell>
                            <TableCell>
                              <Badge className={getTypeColor(transaction.type)}>
                                {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                              </Badge>
                            </TableCell>
                            <TableCell className="font-medium">${transaction.total.toLocaleString()}</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(transaction.status)}>
                                {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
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
                                  <DropdownMenuItem asChild>
                                    <a href={`/transactions/${transaction.id}`}>
                                      <Eye className="mr-2 h-4 w-4" />
                                      View Details
                                    </a>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem asChild>
                                    <a href={`/transactions/${transaction.id}/edit`}>
                                      <Edit className="mr-2 h-4 w-4" />
                                      Edit Entry
                                    </a>
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>
                                    <ArrowUpDown className="mr-2 h-4 w-4" />
                                    Reverse Entry
                                  </DropdownMenuItem>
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
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ledger" className="space-y-6">
                <GeneralLedgerView />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}

// General Ledger Component
function GeneralLedgerView() {
  const accounts = [
    {
      code: "1000",
      name: "Cash",
      type: "Asset",
      balance: 2454.5,
      debit: 5200,
      credit: 2745.5,
    },
    {
      code: "1200",
      name: "Accounts Receivable",
      type: "Asset",
      balance: 2800,
      debit: 2800,
      credit: 5200,
    },
    {
      code: "4000",
      name: "Service Revenue",
      type: "Revenue",
      balance: -2800,
      debit: 0,
      credit: 2800,
    },
    {
      code: "5100",
      name: "Office Supplies",
      type: "Expense",
      balance: 245.5,
      debit: 245.5,
      credit: 0,
    },
    {
      code: "5200",
      name: "Rent Expense",
      type: "Expense",
      balance: 2500,
      debit: 2500,
      credit: 0,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>General Ledger</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Account Code</TableHead>
              <TableHead>Account Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Debits</TableHead>
              <TableHead className="text-right">Credits</TableHead>
              <TableHead className="text-right">Balance</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {accounts.map((account) => (
              <TableRow key={account.code}>
                <TableCell className="font-medium">{account.code}</TableCell>
                <TableCell>{account.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{account.type}</Badge>
                </TableCell>
                <TableCell className="text-right font-medium">
                  {account.debit > 0 ? `$${account.debit.toLocaleString()}` : "-"}
                </TableCell>
                <TableCell className="text-right font-medium">
                  {account.credit > 0 ? `$${account.credit.toLocaleString()}` : "-"}
                </TableCell>
                <TableCell
                  className={`text-right font-bold ${account.balance >= 0 ? "text-primary" : "text-destructive"}`}
                >
                  ${Math.abs(account.balance).toLocaleString()}
                  {account.balance >= 0 ? (
                    <TrendingUp className="inline h-3 w-3 ml-1" />
                  ) : (
                    <TrendingDown className="inline h-3 w-3 ml-1" />
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" asChild>
                    <a href={`/accounts/${account.code}`}>
                      <Eye className="h-4 w-4" />
                    </a>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
