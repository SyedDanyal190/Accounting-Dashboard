import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Printer, Share2, FileText, AlertTriangle, CheckCircle } from "lucide-react"

const taxData = {
  taxYear: 2024,
  businessIncome: 990000,
  deductibleExpenses: 650000,
  taxableIncome: 340000,
  estimatedTax: 71400,
  quarterlyPayments: [
    { quarter: "Q1 2024", amount: 18000, dueDate: "2024-04-15", status: "Paid" },
    { quarter: "Q2 2024", amount: 18000, dueDate: "2024-06-17", status: "Paid" },
    { quarter: "Q3 2024", amount: 17500, dueDate: "2024-09-16", status: "Paid" },
    { quarter: "Q4 2024", amount: 17900, dueDate: "2025-01-15", status: "Due" },
  ],
  deductions: [
    { category: "Office Expenses", amount: 12000 },
    { category: "Travel & Meals", amount: 8500 },
    { category: "Professional Services", amount: 15000 },
    { category: "Equipment Depreciation", amount: 15000 },
    { category: "Insurance", amount: 8000 },
    { category: "Marketing", amount: 25000 },
  ],
}

export default function TaxSummaryPage() {
  const totalQuarterlyPaid = taxData.quarterlyPayments
    .filter((q) => q.status === "Paid")
    .reduce((sum, q) => sum + q.amount, 0)

  const remainingBalance = taxData.estimatedTax - totalQuarterlyPaid

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tax Summary</h1>
          <p className="text-muted-foreground">Tax information for {taxData.taxYear}</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select defaultValue="2024">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2022">2022</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
          <Button variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Tax Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Business Income</CardTitle>
            <FileText className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${taxData.businessIncome.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total revenue for {taxData.taxYear}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxable Income</CardTitle>
            <FileText className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${taxData.taxableIncome.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">After deductions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estimated Tax</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${taxData.estimatedTax.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">21% effective rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining Balance</CardTitle>
            <CheckCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${remainingBalance.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Due by Jan 15, 2025</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Quarterly Payments */}
        <Card>
          <CardHeader>
            <CardTitle>Quarterly Tax Payments</CardTitle>
            <CardDescription>Estimated tax payments for {taxData.taxYear}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {taxData.quarterlyPayments.map((payment, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{payment.quarter}</p>
                    <p className="text-sm text-muted-foreground">
                      Due: {new Date(payment.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="font-bold">${payment.amount.toLocaleString()}</span>
                    <Badge variant={payment.status === "Paid" ? "default" : "destructive"}>{payment.status}</Badge>
                  </div>
                </div>
              ))}
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Paid</span>
                  <span className="font-bold text-success">${totalQuarterlyPaid.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tax Deductions */}
        <Card>
          <CardHeader>
            <CardTitle>Business Deductions</CardTitle>
            <CardDescription>Deductible business expenses for {taxData.taxYear}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {taxData.deductions.map((deduction, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm">{deduction.category}</span>
                  <span className="font-medium">${deduction.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Deductions</span>
                  <span className="font-bold text-primary">${taxData.deductibleExpenses.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tax Calculation Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Tax Calculation</CardTitle>
          <CardDescription>Detailed breakdown of tax calculation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-lg">Gross Business Income</span>
              <span className="text-lg font-semibold">${taxData.businessIncome.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-lg">Less: Business Deductions</span>
              <span className="text-lg font-semibold text-destructive">
                (${taxData.deductibleExpenses.toLocaleString()})
              </span>
            </div>
            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-xl font-bold">Taxable Income</span>
              <span className="text-xl font-bold">${taxData.taxableIncome.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-lg">Tax Rate (21%)</span>
              <span className="text-lg font-semibold">21%</span>
            </div>
            <div className="bg-warning/10 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">Estimated Tax Liability</span>
                <span className="text-2xl font-bold text-warning">${taxData.estimatedTax.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
