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
  Upload,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  Building2,
  CheckCircle,
  AlertCircle,
  Clock,
  RefreshCw,
  Link,
} from "lucide-react"

// Sample bank accounts data
const bankAccounts = [
  {
    id: "BA-001",
    name: "Business Checking",
    bank: "Chase Bank",
    accountNumber: "****1234",
    type: "Checking",
    balance: 15420.75,
    bookBalance: 15200.5,
    lastReconciled: "2024-01-10",
    status: "connected",
    currency: "USD",
  },
  {
    id: "BA-002",
    name: "Business Savings",
    bank: "Chase Bank",
    accountNumber: "****5678",
    type: "Savings",
    balance: 45000.0,
    bookBalance: 45000.0,
    lastReconciled: "2024-01-15",
    status: "connected",
    currency: "USD",
  },
  {
    id: "BA-003",
    name: "Payroll Account",
    bank: "Wells Fargo",
    accountNumber: "****9012",
    type: "Checking",
    balance: 8500.25,
    bookBalance: 8300.0,
    lastReconciled: "2024-01-08",
    status: "needs_reconciliation",
    currency: "USD",
  },
]

// Sample bank transactions
const bankTransactions = [
  {
    id: "BT-001",
    accountId: "BA-001",
    date: "2024-01-15",
    description: "ACH CREDIT ABC CORP PAYMENT",
    amount: 5200.0,
    type: "credit",
    status: "matched",
    matchedTransaction: "TXN-001",
    category: "Income",
  },
  {
    id: "BT-002",
    accountId: "BA-001",
    date: "2024-01-14",
    description: "DEBIT CARD OFFICE DEPOT",
    amount: -245.5,
    type: "debit",
    status: "matched",
    matchedTransaction: "TXN-002",
    category: "Office Supplies",
  },
  {
    id: "BT-003",
    accountId: "BA-001",
    date: "2024-01-13",
    description: "ACH DEBIT RENT PAYMENT",
    amount: -2500.0,
    type: "debit",
    status: "matched",
    matchedTransaction: "TXN-003",
    category: "Rent",
  },
  {
    id: "BT-004",
    accountId: "BA-001",
    date: "2024-01-12",
    description: "WIRE TRANSFER FEE",
    amount: -25.0,
    type: "debit",
    status: "unmatched",
    matchedTransaction: null,
    category: "Bank Fees",
  },
  {
    id: "BT-005",
    accountId: "BA-003",
    date: "2024-01-11",
    description: "PAYROLL DEPOSIT",
    amount: -3500.0,
    type: "debit",
    status: "unmatched",
    matchedTransaction: null,
    category: "Payroll",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "connected":
    case "matched":
      return "bg-primary/10 text-primary border-primary/20"
    case "needs_reconciliation":
    case "unmatched":
      return "bg-destructive/10 text-destructive border-destructive/20"
    case "pending":
      return "bg-secondary/10 text-secondary-foreground border-secondary/20"
    default:
      return "bg-muted text-muted-foreground border-muted-foreground/20"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "connected":
    case "matched":
      return <CheckCircle className="h-4 w-4 text-primary" />
    case "needs_reconciliation":
    case "unmatched":
      return <AlertCircle className="h-4 w-4 text-destructive" />
    case "pending":
      return <Clock className="h-4 w-4 text-secondary" />
    default:
      return <Clock className="h-4 w-4 text-muted-foreground" />
  }
}

export default function BankingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [accountFilter, setAccountFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [activeTab, setActiveTab] = useState("accounts")

  const filteredTransactions = bankTransactions.filter((transaction) => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesAccount = accountFilter === "all" || transaction.accountId === accountFilter
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter

    return matchesSearch && matchesAccount && matchesStatus
  })

  const totalBankBalance = bankAccounts.reduce((sum, account) => sum + account.balance, 0)
  const totalBookBalance = bankAccounts.reduce((sum, account) => sum + account.bookBalance, 0)
  const unmatchedTransactions = bankTransactions.filter((t) => t.status === "unmatched").length
  const accountsNeedingReconciliation = bankAccounts.filter((a) => a.status === "needs_reconciliation").length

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
                <h1 className="text-3xl font-bold text-foreground">Banking & Reconciliation</h1>
                <p className="text-muted-foreground mt-1">Manage bank accounts and reconcile transactions</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Import Statement
                </Button>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Sync Banks
                </Button>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Account
                </Button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Bank Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">${totalBankBalance.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Across {bankAccounts.length} accounts</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Book Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-secondary">${totalBookBalance.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    Diff: ${Math.abs(totalBankBalance - totalBookBalance).toLocaleString()}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Unmatched</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">{unmatchedTransactions}</div>
                  <p className="text-xs text-muted-foreground">Transactions need review</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Need Reconciliation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-accent">{accountsNeedingReconciliation}</div>
                  <p className="text-xs text-muted-foreground">Accounts to reconcile</p>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="accounts">Bank Accounts</TabsTrigger>
                <TabsTrigger value="transactions">Transactions</TabsTrigger>
                <TabsTrigger value="reconciliation">Reconciliation</TabsTrigger>
              </TabsList>

              <TabsContent value="accounts" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Connected Bank Accounts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {bankAccounts.map((account) => (
                        <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-primary/10 rounded-lg">
                              <Building2 className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{account.name}</h3>
                                <Badge className={getStatusColor(account.status)}>
                                  {account.status.replace("_", " ")}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {account.bank} • {account.accountNumber} • {account.type}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Last reconciled: {new Date(account.lastReconciled).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold">${account.balance.toLocaleString()}</div>
                            <div className="text-sm text-muted-foreground">
                              Book: ${account.bookBalance.toLocaleString()}
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              <Button variant="outline" size="sm" asChild>
                                <a href={`/banking/${account.id}/reconcile`}>
                                  <RefreshCw className="h-4 w-4 mr-1" />
                                  Reconcile
                                </a>
                              </Button>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    <Eye className="mr-2 h-4 w-4" />
                                    View Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit Account
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <RefreshCw className="mr-2 h-4 w-4" />
                                    Sync Transactions
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>
                                    <Link className="mr-2 h-4 w-4" />
                                    Reconnect
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Disconnect
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="transactions" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Bank Transactions</CardTitle>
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
                        <Select value={accountFilter} onValueChange={setAccountFilter}>
                          <SelectTrigger className="w-40">
                            <SelectValue placeholder="Account" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Accounts</SelectItem>
                            {bankAccounts.map((account) => (
                              <SelectItem key={account.id} value={account.id}>
                                {account.name}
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
                            <SelectItem value="matched">Matched</SelectItem>
                            <SelectItem value="unmatched">Unmatched</SelectItem>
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
                          <TableHead>Account</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead className="text-right">Amount</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Matched Transaction</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredTransactions.map((transaction) => {
                          const account = bankAccounts.find((acc) => acc.id === transaction.accountId)
                          return (
                            <TableRow key={transaction.id}>
                              <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                              <TableCell className="font-medium">{account?.name}</TableCell>
                              <TableCell className="max-w-xs truncate">{transaction.description}</TableCell>
                              <TableCell>
                                <Badge variant="outline">{transaction.category}</Badge>
                              </TableCell>
                              <TableCell
                                className={`text-right font-medium ${
                                  transaction.amount >= 0 ? "text-primary" : "text-destructive"
                                }`}
                              >
                                {transaction.amount >= 0 ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  {getStatusIcon(transaction.status)}
                                  <Badge className={getStatusColor(transaction.status)}>
                                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                                  </Badge>
                                </div>
                              </TableCell>
                              <TableCell>
                                {transaction.matchedTransaction ? (
                                  <a
                                    href={`/transactions/${transaction.matchedTransaction}`}
                                    className="text-primary hover:underline text-sm"
                                  >
                                    {transaction.matchedTransaction}
                                  </a>
                                ) : (
                                  <span className="text-muted-foreground text-sm">-</span>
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
                                    {transaction.status === "unmatched" && (
                                      <>
                                        <DropdownMenuItem>
                                          <Link className="mr-2 h-4 w-4" />
                                          Match Transaction
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                          <Plus className="mr-2 h-4 w-4" />
                                          Create Entry
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                      </>
                                    )}
                                    <DropdownMenuItem>
                                      <Edit className="mr-2 h-4 w-4" />
                                      Edit Category
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      <Eye className="mr-2 h-4 w-4" />
                                      View Details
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
              </TabsContent>

              <TabsContent value="reconciliation" className="space-y-6">
                <ReconciliationView />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}

// Reconciliation Component
function ReconciliationView() {
  const reconciliationData = [
    {
      accountId: "BA-001",
      accountName: "Business Checking",
      statementDate: "2024-01-15",
      statementBalance: 15420.75,
      bookBalance: 15200.5,
      difference: 220.25,
      status: "in_progress",
      outstandingDeposits: 500.0,
      outstandingChecks: 279.75,
    },
    {
      accountId: "BA-003",
      accountName: "Payroll Account",
      statementDate: "2024-01-10",
      statementBalance: 8500.25,
      bookBalance: 8300.0,
      difference: 200.25,
      status: "needs_attention",
      outstandingDeposits: 0,
      outstandingChecks: 200.25,
    },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Account Reconciliation Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reconciliationData.map((recon) => (
              <div key={recon.accountId} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">{recon.accountName}</h3>
                    <p className="text-sm text-muted-foreground">
                      Statement Date: {new Date(recon.statementDate).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className={getStatusColor(recon.status)}>{recon.status.replace("_", " ").toUpperCase()}</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Statement Balance</p>
                    <p className="font-semibold">${recon.statementBalance.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Book Balance</p>
                    <p className="font-semibold">${recon.bookBalance.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Difference</p>
                    <p className={`font-semibold ${recon.difference === 0 ? "text-primary" : "text-destructive"}`}>
                      ${Math.abs(recon.difference).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Outstanding Items</p>
                    <p className="font-semibold">
                      ${(recon.outstandingDeposits + recon.outstandingChecks).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button size="sm" asChild>
                    <a href={`/banking/${recon.accountId}/reconcile`}>
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Start Reconciliation
                    </a>
                  </Button>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
