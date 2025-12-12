"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { ArrowLeft, Plus, Trash2, Save, Send, Calculator, AlertCircle } from "lucide-react"

interface JournalEntry {
  id: string
  account: string
  accountCode: string
  description: string
  debit: number
  credit: number
}

const accounts = [
  { code: "1000", name: "Cash", type: "Asset" },
  { code: "1200", name: "Accounts Receivable", type: "Asset" },
  { code: "1300", name: "Inventory", type: "Asset" },
  { code: "1500", name: "Equipment", type: "Asset" },
  { code: "2000", name: "Accounts Payable", type: "Liability" },
  { code: "2100", name: "Notes Payable", type: "Liability" },
  { code: "3000", name: "Owner's Equity", type: "Equity" },
  { code: "4000", name: "Service Revenue", type: "Revenue" },
  { code: "4100", name: "Sales Revenue", type: "Revenue" },
  { code: "5000", name: "Cost of Goods Sold", type: "Expense" },
  { code: "5100", name: "Office Supplies", type: "Expense" },
  { code: "5200", name: "Rent Expense", type: "Expense" },
  { code: "5300", name: "Utilities Expense", type: "Expense" },
  { code: "5400", name: "Marketing Expense", type: "Expense" },
]

export default function NewTransactionPage() {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    description: "",
    reference: "",
    notes: "",
  })

  const [entries, setEntries] = useState<JournalEntry[]>([
    { id: "1", account: "", accountCode: "", description: "", debit: 0, credit: 0 },
    { id: "2", account: "", accountCode: "", description: "", debit: 0, credit: 0 },
  ])

  const addEntry = () => {
    const newEntry: JournalEntry = {
      id: String(Date.now()),
      account: "",
      accountCode: "",
      description: "",
      debit: 0,
      credit: 0,
    }
    setEntries([...entries, newEntry])
  }

  const removeEntry = (id: string) => {
    if (entries.length > 2) {
      setEntries(entries.filter((entry) => entry.id !== id))
    }
  }

  const updateEntry = (id: string, field: keyof JournalEntry, value: string | number) => {
    setEntries(
      entries.map((entry) => {
        if (entry.id === id) {
          const updatedEntry = { ...entry, [field]: value }

          // Auto-populate account name when code is selected
          if (field === "accountCode") {
            const account = accounts.find((acc) => acc.code === value)
            if (account) {
              updatedEntry.account = account.name
            }
          }

          return updatedEntry
        }
        return entry
      }),
    )
  }

  const totalDebits = entries.reduce((sum, entry) => sum + (entry.debit || 0), 0)
  const totalCredits = entries.reduce((sum, entry) => sum + (entry.credit || 0), 0)
  const isBalanced = totalDebits === totalCredits && totalDebits > 0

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
                  <a href="/transactions">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Transactions
                  </a>
                </Button>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">New Journal Entry</h1>
                  <p className="text-muted-foreground mt-1">Create a new double-entry transaction</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
                <Button size="sm" disabled={!isBalanced}>
                  <Send className="h-4 w-4 mr-2" />
                  Post Entry
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Main Form */}
              <div className="lg:col-span-3 space-y-6">
                {/* Transaction Details */}
                <Card>
                  <CardHeader>
                    <CardTitle>Transaction Details</CardTitle>
                    <CardDescription>Basic information about this journal entry</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="date">Date *</Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reference">Reference</Label>
                        <Input
                          id="reference"
                          value={formData.reference}
                          onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                          placeholder="e.g., INV-001, CHK-123"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="transactionId">Transaction ID</Label>
                        <Input
                          id="transactionId"
                          value={`TXN-${String(Date.now()).slice(-6)}`}
                          readOnly
                          className="bg-muted"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description *</Label>
                      <Input
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Brief description of the transaction"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Journal Entries */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Journal Entries</CardTitle>
                        <CardDescription>Double-entry bookkeeping requires debits to equal credits</CardDescription>
                      </div>
                      <Button onClick={addEntry} size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Line
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
                        <div className="col-span-2">Account Code</div>
                        <div className="col-span-3">Account Name</div>
                        <div className="col-span-3">Description</div>
                        <div className="col-span-2">Debit</div>
                        <div className="col-span-2">Credit</div>
                        <div className="col-span-0"></div>
                      </div>

                      {/* Entries */}
                      {entries.map((entry, index) => (
                        <div key={entry.id} className="grid grid-cols-12 gap-4 items-center">
                          <div className="col-span-2">
                            <Select
                              value={entry.accountCode}
                              onValueChange={(value) => updateEntry(entry.id, "accountCode", value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Code" />
                              </SelectTrigger>
                              <SelectContent>
                                {accounts.map((account) => (
                                  <SelectItem key={account.code} value={account.code}>
                                    {account.code}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="col-span-3">
                            <Input
                              value={entry.account}
                              onChange={(e) => updateEntry(entry.id, "account", e.target.value)}
                              placeholder="Account name"
                              readOnly={!!entry.accountCode}
                              className={entry.accountCode ? "bg-muted" : ""}
                            />
                          </div>
                          <div className="col-span-3">
                            <Input
                              value={entry.description}
                              onChange={(e) => updateEntry(entry.id, "description", e.target.value)}
                              placeholder="Line description"
                            />
                          </div>
                          <div className="col-span-2">
                            <Input
                              type="number"
                              step="0.01"
                              value={entry.debit || ""}
                              onChange={(e) => updateEntry(entry.id, "debit", Number.parseFloat(e.target.value) || 0)}
                              placeholder="0.00"
                            />
                          </div>
                          <div className="col-span-2">
                            <Input
                              type="number"
                              step="0.01"
                              value={entry.credit || ""}
                              onChange={(e) => updateEntry(entry.id, "credit", Number.parseFloat(e.target.value) || 0)}
                              placeholder="0.00"
                            />
                          </div>
                          <div className="col-span-0">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeEntry(entry.id)}
                              disabled={entries.length <= 2}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}

                      {/* Totals */}
                      <div className="border-t pt-4">
                        <div className="grid grid-cols-12 gap-4 font-medium">
                          <div className="col-span-8 text-right">Totals:</div>
                          <div className="col-span-2 text-right">${totalDebits.toFixed(2)}</div>
                          <div className="col-span-2 text-right">${totalCredits.toFixed(2)}</div>
                        </div>
                        <div className="grid grid-cols-12 gap-4 mt-2">
                          <div className="col-span-8 text-right text-sm text-muted-foreground">Difference:</div>
                          <div className="col-span-4 text-right">
                            <span className={`font-medium ${isBalanced ? "text-primary" : "text-destructive"}`}>
                              ${Math.abs(totalDebits - totalCredits).toFixed(2)}
                              {!isBalanced && totalDebits + totalCredits > 0 && (
                                <AlertCircle className="inline h-4 w-4 ml-1" />
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Notes */}
                <Card>
                  <CardHeader>
                    <CardTitle>Additional Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Label htmlFor="notes">Notes</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Additional notes about this transaction..."
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Balance Check */}
                <Card>
                  <CardHeader>
                    <CardTitle>Balance Check</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Total Debits:</span>
                        <span className="font-medium">${totalDebits.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total Credits:</span>
                        <span className="font-medium">${totalCredits.toFixed(2)}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-bold">
                        <span>Status:</span>
                        <span className={isBalanced ? "text-primary" : "text-destructive"}>
                          {isBalanced ? "Balanced" : "Unbalanced"}
                        </span>
                      </div>
                    </div>
                    {!isBalanced && totalDebits + totalCredits > 0 && (
                      <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                        <div className="flex items-center gap-2 text-destructive text-sm">
                          <AlertCircle className="h-4 w-4" />
                          <span>Debits must equal credits</span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Quick Templates */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Templates</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-transparent" variant="outline" size="sm">
                      <Calculator className="h-4 w-4 mr-2" />
                      Cash Sale
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline" size="sm">
                      <Calculator className="h-4 w-4 mr-2" />
                      Expense Payment
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline" size="sm">
                      <Calculator className="h-4 w-4 mr-2" />
                      Invoice Payment
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline" size="sm">
                      <Calculator className="h-4 w-4 mr-2" />
                      Bank Transfer
                    </Button>
                  </CardContent>
                </Card>

                {/* Account Reference */}
                <Card>
                  <CardHeader>
                    <CardTitle>Account Types</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Assets:</span>
                      <span>Debit increases</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Liabilities:</span>
                      <span>Credit increases</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Equity:</span>
                      <span>Credit increases</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Revenue:</span>
                      <span>Credit increases</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Expenses:</span>
                      <span>Debit increases</span>
                    </div>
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
