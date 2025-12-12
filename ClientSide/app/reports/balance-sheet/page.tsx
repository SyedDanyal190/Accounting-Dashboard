import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Printer, Share2, Building, Wallet, CreditCard } from "lucide-react"

const balanceSheetData = {
  asOfDate: "December 31, 2024",
  assets: {
    currentAssets: {
      cash: 125000,
      accountsReceivable: 85000,
      inventory: 65000,
      prepaidExpenses: 12000,
      total: 287000,
    },
    fixedAssets: {
      equipment: 150000,
      accumulatedDepreciation: -45000,
      building: 300000,
      land: 100000,
      total: 505000,
    },
    totalAssets: 792000,
  },
  liabilities: {
    currentLiabilities: {
      accountsPayable: 45000,
      shortTermDebt: 25000,
      accruedExpenses: 18000,
      total: 88000,
    },
    longTermLiabilities: {
      longTermDebt: 200000,
      mortgage: 180000,
      total: 380000,
    },
    totalLiabilities: 468000,
  },
  equity: {
    retainedEarnings: 224000,
    commonStock: 100000,
    total: 324000,
  },
}

export default function BalanceSheetPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Balance Sheet</h1>
          <p className="text-muted-foreground">Financial position as of {balanceSheetData.asOfDate}</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select defaultValue="2024-12-31">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024-12-31">Dec 31, 2024</SelectItem>
              <SelectItem value="2024-09-30">Sep 30, 2024</SelectItem>
              <SelectItem value="2024-06-30">Jun 30, 2024</SelectItem>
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
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
            <Building className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${balanceSheetData.assets.totalAssets.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+8.2% from previous quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Liabilities</CardTitle>
            <CreditCard className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${balanceSheetData.liabilities.totalLiabilities.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">-2.1% from previous quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Equity</CardTitle>
            <Wallet className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${balanceSheetData.equity.total.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+15.3% from previous quarter</p>
          </CardContent>
        </Card>
      </div>

      {/* Balance Sheet Statement */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Assets */}
        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Assets</CardTitle>
            <CardDescription>Resources owned by the company</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Current Assets */}
              <div>
                <h4 className="font-semibold mb-3">Current Assets</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Cash & Cash Equivalents</span>
                    <span className="font-medium">${balanceSheetData.assets.currentAssets.cash.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Accounts Receivable</span>
                    <span className="font-medium">
                      ${balanceSheetData.assets.currentAssets.accountsReceivable.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Inventory</span>
                    <span className="font-medium">
                      ${balanceSheetData.assets.currentAssets.inventory.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Prepaid Expenses</span>
                    <span className="font-medium">
                      ${balanceSheetData.assets.currentAssets.prepaidExpenses.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-t font-semibold">
                    <span>Total Current Assets</span>
                    <span>${balanceSheetData.assets.currentAssets.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Fixed Assets */}
              <div>
                <h4 className="font-semibold mb-3">Fixed Assets</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Equipment</span>
                    <span className="font-medium">
                      ${balanceSheetData.assets.fixedAssets.equipment.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Less: Accumulated Depreciation</span>
                    <span className="font-medium text-destructive">
                      ${balanceSheetData.assets.fixedAssets.accumulatedDepreciation.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Building</span>
                    <span className="font-medium">
                      ${balanceSheetData.assets.fixedAssets.building.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Land</span>
                    <span className="font-medium">${balanceSheetData.assets.fixedAssets.land.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-t font-semibold">
                    <span>Total Fixed Assets</span>
                    <span>${balanceSheetData.assets.fixedAssets.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="bg-primary/10 p-3 rounded-lg">
                <div className="flex justify-between items-center font-bold text-lg">
                  <span>TOTAL ASSETS</span>
                  <span>${balanceSheetData.assets.totalAssets.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Liabilities & Equity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-destructive">Liabilities & Equity</CardTitle>
            <CardDescription>Claims against company assets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Current Liabilities */}
              <div>
                <h4 className="font-semibold mb-3">Current Liabilities</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Accounts Payable</span>
                    <span className="font-medium">
                      ${balanceSheetData.liabilities.currentLiabilities.accountsPayable.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Short-term Debt</span>
                    <span className="font-medium">
                      ${balanceSheetData.liabilities.currentLiabilities.shortTermDebt.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Accrued Expenses</span>
                    <span className="font-medium">
                      ${balanceSheetData.liabilities.currentLiabilities.accruedExpenses.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-t font-semibold">
                    <span>Total Current Liabilities</span>
                    <span>${balanceSheetData.liabilities.currentLiabilities.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Long-term Liabilities */}
              <div>
                <h4 className="font-semibold mb-3">Long-term Liabilities</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Long-term Debt</span>
                    <span className="font-medium">
                      ${balanceSheetData.liabilities.longTermLiabilities.longTermDebt.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Mortgage Payable</span>
                    <span className="font-medium">
                      ${balanceSheetData.liabilities.longTermLiabilities.mortgage.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-t font-semibold">
                    <span>Total Long-term Liabilities</span>
                    <span>${balanceSheetData.liabilities.longTermLiabilities.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="bg-destructive/10 p-3 rounded-lg">
                <div className="flex justify-between items-center font-bold">
                  <span>TOTAL LIABILITIES</span>
                  <span>${balanceSheetData.liabilities.totalLiabilities.toLocaleString()}</span>
                </div>
              </div>

              {/* Equity */}
              <div>
                <h4 className="font-semibold mb-3 text-success">Owner's Equity</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Common Stock</span>
                    <span className="font-medium">${balanceSheetData.equity.commonStock.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Retained Earnings</span>
                    <span className="font-medium">${balanceSheetData.equity.retainedEarnings.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-t font-semibold">
                    <span>Total Equity</span>
                    <span>${balanceSheetData.equity.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="bg-success/10 p-3 rounded-lg">
                <div className="flex justify-between items-center font-bold text-lg">
                  <span>TOTAL LIABILITIES & EQUITY</span>
                  <span>
                    ${(balanceSheetData.liabilities.totalLiabilities + balanceSheetData.equity.total).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
