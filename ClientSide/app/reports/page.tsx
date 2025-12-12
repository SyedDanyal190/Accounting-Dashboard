import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Download, FileText, TrendingUp, DollarSign, BarChart3 } from "lucide-react"

const reportTypes = [
  {
    id: "profit-loss",
    title: "Profit & Loss",
    description: "Income statement showing revenue, expenses, and net profit",
    icon: TrendingUp,
    href: "/reports/profit-loss",
    color: "bg-success/10 text-success",
  },
  {
    id: "balance-sheet",
    title: "Balance Sheet",
    description: "Assets, liabilities, and equity at a specific point in time",
    icon: BarChart3,
    href: "/reports/balance-sheet",
    color: "bg-primary/10 text-primary",
  },
  {
    id: "cash-flow",
    title: "Cash Flow",
    description: "Cash inflows and outflows from operations, investing, and financing",
    icon: DollarSign,
    href: "/reports/cash-flow",
    color: "bg-warning/10 text-warning",
  },
  {
    id: "tax-summary",
    title: "Tax Summary",
    description: "Tax-related transactions and summaries for filing",
    icon: FileText,
    href: "/reports/tax-summary",
    color: "bg-accent/10 text-accent",
  },
]

const recentReports = [
  { name: "Q4 2024 Profit & Loss", date: "2024-12-31", type: "Profit & Loss", status: "Generated" },
  { name: "December 2024 Balance Sheet", date: "2024-12-31", type: "Balance Sheet", status: "Generated" },
  { name: "Annual Cash Flow 2024", date: "2024-12-31", type: "Cash Flow", status: "Generated" },
  { name: "Tax Summary 2024", date: "2024-12-31", type: "Tax Summary", status: "Draft" },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Reports</h1>
          <p className="text-muted-foreground">Generate comprehensive financial reports and statements</p>
        </div>
        <Button>
          <Calendar className="mr-2 h-4 w-4" />
          Schedule Report
        </Button>
      </div>

      {/* Report Types Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {reportTypes.map((report) => {
          const Icon = report.icon
          return (
            <Card key={report.id} className="cursor-pointer transition-colors hover:bg-muted/50">
              <CardHeader className="pb-3">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${report.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{report.title}</CardTitle>
                <CardDescription className="text-sm">{report.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-transparent" variant="outline">
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
          <CardDescription>Your recently generated financial reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentReports.map((report, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="bg-muted rounded-lg p-2">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium">{report.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {report.type} • Generated on {new Date(report.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={report.status === "Generated" ? "default" : "secondary"}>{report.status}</Badge>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download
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
