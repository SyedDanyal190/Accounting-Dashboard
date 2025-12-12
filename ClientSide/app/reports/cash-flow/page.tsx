import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Printer, Share2, TrendingUp, Activity } from "lucide-react"

const cashFlowData = {
  period: "Year Ended December 31, 2024",
  operatingActivities: {
    netIncome: 340000,
    depreciation: 15000,
    accountsReceivableChange: -12000,
    inventoryChange: -8000,
    accountsPayableChange: 5000,
    total: 340000,
  },
  investingActivities: {
    equipmentPurchase: -25000,
    buildingImprovements: -15000,
    total: -40000,
  },
  financingActivities: {
    loanProceeds: 50000,
    loanRepayments: -30000,
    dividendsPaid: -45000,
    total: -25000,
  },
  netCashFlow: 275000,
  beginningCash: 85000,
  endingCash: 360000,
}

export default function CashFlowPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cash Flow Statement</h1>
          <p className="text-muted-foreground">Cash flows for {cashFlowData.period}</p>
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
            <CardTitle className="text-sm font-medium">Operating Cash Flow</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${cashFlowData.operatingActivities.total.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+18.5% from previous year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Cash Flow</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${cashFlowData.netCashFlow.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Strong positive flow</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ending Cash</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${cashFlowData.endingCash.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+323% increase</p>
          </CardContent>
        </Card>
      </div>

      {/* Cash Flow Statement */}
      <Card>
        <CardHeader>
          <CardTitle>Cash Flow Statement</CardTitle>
          <CardDescription>Detailed cash flow analysis by activity type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-8">
            {/* Operating Activities */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-success">Cash Flows from Operating Activities</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2">
                  <span>Net Income</span>
                  <span className="font-medium">${cashFlowData.operatingActivities.netIncome.toLocaleString()}</span>
                </div>
                <div className="ml-4 space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Adjustments to reconcile net income:</p>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Depreciation and Amortization</span>
                    <span className="font-medium">
                      ${cashFlowData.operatingActivities.depreciation.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Increase in Accounts Receivable</span>
                    <span className="font-medium text-destructive">
                      (${Math.abs(cashFlowData.operatingActivities.accountsReceivableChange).toLocaleString()})
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Increase in Inventory</span>
                    <span className="font-medium text-destructive">
                      (${Math.abs(cashFlowData.operatingActivities.inventoryChange).toLocaleString()})
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-sm">Increase in Accounts Payable</span>
                    <span className="font-medium">
                      ${cashFlowData.operatingActivities.accountsPayableChange.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center py-3 border-t-2 font-bold">
                  <span>Net Cash from Operating Activities</span>
                  <span className="text-success">${cashFlowData.operatingActivities.total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Investing Activities */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-primary">Cash Flows from Investing Activities</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2">
                  <span>Purchase of Equipment</span>
                  <span className="font-medium text-destructive">
                    (${Math.abs(cashFlowData.investingActivities.equipmentPurchase).toLocaleString()})
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Building Improvements</span>
                  <span className="font-medium text-destructive">
                    (${Math.abs(cashFlowData.investingActivities.buildingImprovements).toLocaleString()})
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-t-2 font-bold">
                  <span>Net Cash from Investing Activities</span>
                  <span className="text-destructive">
                    (${Math.abs(cashFlowData.investingActivities.total).toLocaleString()})
                  </span>
                </div>
              </div>
            </div>

            {/* Financing Activities */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-warning">Cash Flows from Financing Activities</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2">
                  <span>Proceeds from Loan</span>
                  <span className="font-medium">${cashFlowData.financingActivities.loanProceeds.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Loan Repayments</span>
                  <span className="font-medium text-destructive">
                    (${Math.abs(cashFlowData.financingActivities.loanRepayments).toLocaleString()})
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Dividends Paid</span>
                  <span className="font-medium text-destructive">
                    (${Math.abs(cashFlowData.financingActivities.dividendsPaid).toLocaleString()})
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-t-2 font-bold">
                  <span>Net Cash from Financing Activities</span>
                  <span className="text-destructive">
                    (${Math.abs(cashFlowData.financingActivities.total).toLocaleString()})
                  </span>
                </div>
              </div>
            </div>

            {/* Net Change in Cash */}
            <div className="bg-muted/50 p-6 rounded-lg space-y-3">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Net Increase in Cash</span>
                <span className="text-success">${cashFlowData.netCashFlow.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Cash at Beginning of Year</span>
                <span className="font-medium">${cashFlowData.beginningCash.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold border-t pt-3">
                <span>Cash at End of Year</span>
                <span className="text-primary">${cashFlowData.endingCash.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
