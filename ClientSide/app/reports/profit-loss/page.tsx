import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Printer, Share2, TrendingUp } from "lucide-react"

const profitLossData = {
  period: "January 1, 2024 - December 31, 2024",
  revenue: {
    salesRevenue: 850000,
    serviceRevenue: 125000,
    otherRevenue: 15000,
    total: 990000,
  },
  expenses: {
    costOfGoodsSold: 340000,
    salariesWages: 180000,
    rent: 48000,
    utilities: 12000,
    marketing: 25000,
    insurance: 8000,
    depreciation: 15000,
    otherExpenses: 22000,
    total: 650000,
  },
  netIncome: 340000,
}

export default function ProfitLossPage() {
  const grossProfit = profitLossData.revenue.total - profitLossData.expenses.costOfGoodsSold
  const grossProfitMargin = ((grossProfit / profitLossData.revenue.total) * 100).toFixed(1)
  const netProfitMargin = ((profitLossData.netIncome / profitLossData.revenue.total) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Profit & Loss Statement</h1>
          <p className="text-muted-foreground">Income statement for {profitLossData.period}</p>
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

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${profitLossData.revenue.total.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12.5% from previous year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gross Profit</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${grossProfit.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{grossProfitMargin}% margin</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${profitLossData.netIncome.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{netProfitMargin}% margin</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed P&L Statement */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Statement</CardTitle>
          <CardDescription>Complete profit and loss breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Revenue Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-success">Revenue</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Sales Revenue</span>
                  <span className="font-medium">${profitLossData.revenue.salesRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Service Revenue</span>
                  <span className="font-medium">${profitLossData.revenue.serviceRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Other Revenue</span>
                  <span className="font-medium">${profitLossData.revenue.otherRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-t-2 font-bold text-lg">
                  <span>Total Revenue</span>
                  <span className="text-success">${profitLossData.revenue.total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Expenses Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-destructive">Expenses</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Cost of Goods Sold</span>
                  <span className="font-medium">${profitLossData.expenses.costOfGoodsSold.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Salaries & Wages</span>
                  <span className="font-medium">${profitLossData.expenses.salariesWages.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Rent</span>
                  <span className="font-medium">${profitLossData.expenses.rent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Utilities</span>
                  <span className="font-medium">${profitLossData.expenses.utilities.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Marketing</span>
                  <span className="font-medium">${profitLossData.expenses.marketing.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Insurance</span>
                  <span className="font-medium">${profitLossData.expenses.insurance.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Depreciation</span>
                  <span className="font-medium">${profitLossData.expenses.depreciation.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span>Other Expenses</span>
                  <span className="font-medium">${profitLossData.expenses.otherExpenses.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-t-2 font-bold text-lg">
                  <span>Total Expenses</span>
                  <span className="text-destructive">${profitLossData.expenses.total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Net Income */}
            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">Net Income</span>
                <span className="text-2xl font-bold text-success">${profitLossData.netIncome.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
