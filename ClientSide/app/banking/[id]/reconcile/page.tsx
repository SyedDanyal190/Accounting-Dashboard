"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { ArrowLeft, CheckCircle, AlertCircle, Save, Download } from "lucide-react"

// Sample reconciliation data
const reconciliationData = {
  account: {
    id: "BA-001",
    name: "Business Checking",
    bank: "Chase Bank",
    accountNumber: "****1234",
  },
  statementDate: "2024-01-15",
  statementBalance: 15420.75,
  bookBalance: 15200.5,
  previousReconciliation: "2024-01-10",
}

const outstandingTransactions = [
  {
    id: "OUT-001",
    date: "2024-01-16",
    description: "Check #1001 - Office Rent",
    amount: -2500.0,
    type: "check",
    cleared: false,
  },
  {
    id: "OUT-002",
    date: "2024-01-17",
    description: "Deposit - Client Payment",
    amount: 1800.0,
    type: "deposit",
    cleared: false,
  },
  {
    id: "OUT-003",
    date: "2024-01-14",
    description: "ACH Transfer - Utilities",
    amount: -320.25,
    type: "ach",
    cleared: true,
  },
]

const bankStatementItems = [
  {
    id: "BS-001",
    date: "2024-01-15",
    description: "ACH CREDIT ABC CORP",
    amount: 5200.0,
    matched: true,
    matchedTransaction: "TXN-001",
  },
  {
    id: "BS-002",
    date: "2024-01-14",
    description: "DEBIT CARD OFFICE DEPOT",
    amount: -245.5,
    matched: true,
    matchedTransaction: "TXN-002",
  },
  {
    id: "BS-003",
    date: "2024-01-13",
    description: "ACH DEBIT UTILITIES",
    amount: -320.25,
    matched: false,
    matchedTransaction: null,
  },
  {
    id: "BS-004",
    date: "2024-01-12",
    description: "WIRE TRANSFER FEE",
    amount: -25.0,
    matched: false,
    matchedTransaction: null,
  },
]

export default function ReconcilePage({ params }: { params: { id: string } }) {
  const [clearedTransactions, setClearedTransactions] = useState<string[]>(
    outstandingTransactions.filter((t) => t.cleared).map((t) => t.id),
  )
  const [adjustments, setAdjustments] = useState(0)

  const handleTransactionToggle = (transactionId: string) => {
    setClearedTransactions((prev) =>
      prev.includes(transactionId) ? prev.filter((id) => id !== transactionId) : [...prev, transactionId],
    )
  }

  const clearedAmount = outstandingTransactions
    .filter((t) => clearedTransactions.includes(t.id))
    .reduce((sum, t) => sum + t.amount, 0)

  const reconciledBalance = reconciliationData.bookBalance + clearedAmount + adjustments
  const difference = reconciliationData.statementBalance - reconciledBalance
  const isReconciled = Math.abs(difference) < 0.01

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" asChild>
                  <a href="/banking">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Banking
                  </a>
                </Button>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Bank Reconciliation</h1>
                  <p className="text-muted-foreground mt-1">
                    {reconciliationData.account.name} • {reconciliationData.account.bank}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
                <Button size="sm" disabled={!isReconciled}>
                  <Save className="h-4 w-4 mr-2" />
                  Complete Reconciliation
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Statement Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Statement Information</CardTitle>
                    <CardDescription>Enter your bank statement details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="statementDate">Statement Date</Label>
                        <Input
                          id="statementDate"
                          type="date"
                          value={reconciliationData.statementDate}
                          readOnly
                          className="bg-muted"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="statementBalance">Statement Balance</Label>
                        <Input
                          id="statementBalance"
                          value={`$${reconciliationData.statementBalance.toFixed(2)}`}
                          readOnly
                          className="bg-muted"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Outstanding Transactions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Outstanding Transactions</CardTitle>
                    <CardDescription>Mark transactions that have cleared the bank</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-12">Cleared</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {outstandingTransactions.map((transaction) => (
                          <TableRow key={transaction.id}>
                            <TableCell>
                              <Checkbox
                                checked={clearedTransactions.includes(transaction.id)}
                                onCheckedChange={() => handleTransactionToggle(transaction.id)}
                              />
                            </TableCell>
                            <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                            <TableCell>{transaction.description}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{transaction.type}</Badge>
                            </TableCell>
                            <TableCell
                              className={`text-right font-medium ${
                                transaction.amount >= 0 ? "text-primary" : "text-destructive"
                              }`}
                            >
                              {transaction.amount >= 0 ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* Bank Statement Items */}
                <Card>
                  <CardHeader>
                    <CardTitle>Bank Statement Items</CardTitle>
                    <CardDescription>Items from your bank statement</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead className="text-right">Amount</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Matched Transaction</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {bankStatementItems.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                            <TableCell>{item.description}</TableCell>
                            <TableCell
                              className={`text-right font-medium ${
                                item.amount >= 0 ? "text-primary" : "text-destructive"
                              }`}
                            >
                              {item.amount >= 0 ? "+" : ""}${Math.abs(item.amount).toFixed(2)}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                {item.matched ? (
                                  <CheckCircle className="h-4 w-4 text-primary" />
                                ) : (
                                  <AlertCircle className="h-4 w-4 text-destructive" />
                                )}
                                <Badge
                                  className={
                                    item.matched ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                                  }
                                >
                                  {item.matched ? "Matched" : "Unmatched"}
                                </Badge>
                              </div>
                            </TableCell>
                            <TableCell>
                              {item.matchedTransaction ? (
                                <a
                                  href={`/transactions/${item.matchedTransaction}`}
                                  className="text-primary hover:underline text-sm"
                                >
                                  {item.matchedTransaction}
                                </a>
                              ) : (
                                <Button variant="outline" size="sm">
                                  Match
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Reconciliation Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle>Reconciliation Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">Statement Balance:</span>
                        <span className="font-medium">${reconciliationData.statementBalance.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Book Balance:</span>
                        <span className="font-medium">${reconciliationData.bookBalance.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Cleared Items:</span>
                        <span className="font-medium">${clearedAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Adjustments:</span>
                        <Input
                          type="number"
                          step="0.01"
                          value={adjustments}
                          onChange={(e) => setAdjustments(Number.parseFloat(e.target.value) || 0)}
                          className="w-24 h-6 text-right text-sm"
                        />
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="text-sm">Reconciled Balance:</span>
                        <span className="font-medium">${reconciledBalance.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-bold">
                        <span>Difference:</span>
                        <span className={difference === 0 ? "text-primary" : "text-destructive"}>
                          ${Math.abs(difference).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {isReconciled ? (
                      <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                        <div className="flex items-center gap-2 text-primary">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-sm font-medium">Ready to reconcile!</span>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                        <div className="flex items-center gap-2 text-destructive">
                          <AlertCircle className="h-4 w-4" />
                          <span className="text-sm font-medium">Balances don't match</span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-transparent" variant="outline" size="sm">
                      Add Bank Adjustment
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline" size="sm">
                      Import Statement
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline" size="sm">
                      View Previous Reconciliation
                    </Button>
                  </CardContent>
                </Card>

                {/* Reconciliation Tips */}
                <Card>
                  <CardHeader>
                    <CardTitle>Tips</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm text-muted-foreground">
                    <p>• Check all cleared transactions</p>
                    <p>• Match bank statement items</p>
                    <p>• Add adjustments for bank fees</p>
                    <p>• Ensure difference is $0.00</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
