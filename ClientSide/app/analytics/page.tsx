import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, DollarSign, Users, BarChart3, Activity } from "lucide-react"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart as RechartsPieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"

const kpiData = {
  revenue: {
    current: 990000,
    previous: 875000,
    growth: 13.1,
    target: 1200000,
    targetProgress: 82.5,
  },
  profit: {
    current: 340000,
    previous: 285000,
    growth: 19.3,
    margin: 34.3,
  },
  cashFlow: {
    current: 275000,
    previous: 195000,
    growth: 41.0,
    runway: 18,
  },
  customers: {
    current: 1250,
    previous: 1100,
    growth: 13.6,
    churn: 2.1,
  },
}

const revenueData = [
  { month: "Jan", revenue: 85000, profit: 29000 },
  { month: "Feb", revenue: 92000, profit: 31500 },
  { month: "Mar", revenue: 88000, profit: 30000 },
  { month: "Apr", revenue: 95000, profit: 32500 },
  { month: "May", revenue: 102000, profit: 35000 },
  { month: "Jun", revenue: 98000, profit: 33500 },
  { month: "Jul", revenue: 105000, profit: 36000 },
  { month: "Aug", revenue: 97000, profit: 33000 },
  { month: "Sep", revenue: 103000, profit: 35500 },
  { month: "Oct", revenue: 99000, profit: 34000 },
  { month: "Nov", revenue: 96000, profit: 32500 },
  { month: "Dec", revenue: 90000, profit: 31000 },
]

const expenseBreakdown = [
  { name: "Salaries", value: 293000, color: "hsl(var(--primary))" },
  { name: "Marketing", value: 65000, color: "hsl(var(--success))" },
  { name: "Operations", value: 98000, color: "hsl(var(--warning))" },
  { name: "Technology", value: 75000, color: "hsl(var(--destructive))" },
  { name: "Other", value: 119000, color: "hsl(var(--muted))" },
]

const departmentPerformance = [
  { department: "Sales", revenue: 450000, target: 500000, efficiency: 90 },
  { department: "Marketing", revenue: 320000, target: 350000, efficiency: 91 },
  { department: "Product", revenue: 220000, target: 200000, efficiency: 110 },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Analytics</h1>
          <p className="text-muted-foreground">Comprehensive insights and KPI tracking for data-driven decisions</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select defaultValue="12months">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12months">Last 12 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="ytd">Year to Date</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">Export Report</Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${kpiData.revenue.current.toLocaleString()}</div>
            <div className="flex items-center space-x-2 text-xs">
              <TrendingUp className="h-3 w-3 text-success" />
              <span className="text-success">+{kpiData.revenue.growth}%</span>
              <span className="text-muted-foreground">vs last year</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${kpiData.profit.current.toLocaleString()}</div>
            <div className="flex items-center space-x-2 text-xs">
              <TrendingUp className="h-3 w-3 text-success" />
              <span className="text-success">+{kpiData.profit.growth}%</span>
              <span className="text-muted-foreground">{kpiData.profit.margin}% margin</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cash Flow</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${kpiData.cashFlow.current.toLocaleString()}</div>
            <div className="flex items-center space-x-2 text-xs">
              <TrendingUp className="h-3 w-3 text-success" />
              <span className="text-success">+{kpiData.cashFlow.growth}%</span>
              <span className="text-muted-foreground">{kpiData.cashFlow.runway}mo runway</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customers</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpiData.customers.current.toLocaleString()}</div>
            <div className="flex items-center space-x-2 text-xs">
              <TrendingUp className="h-3 w-3 text-success" />
              <span className="text-success">+{kpiData.customers.growth}%</span>
              <span className="text-muted-foreground">{kpiData.customers.churn}% churn</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="revenue">Revenue Analysis</TabsTrigger>
          <TabsTrigger value="expenses">Expense Analysis</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Revenue Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue & Profit Trend</CardTitle>
                <CardDescription>Monthly revenue and profit performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="hsl(var(--primary))"
                      name="Revenue"
                      strokeWidth={2}
                    />
                    <Line type="monotone" dataKey="profit" stroke="hsl(var(--success))" name="Profit" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Expense Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Expense Distribution</CardTitle>
                <CardDescription>Breakdown of expenses by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={expenseBreakdown}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {expenseBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]} />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Department Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Department Performance</CardTitle>
              <CardDescription>Revenue performance by department against targets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentPerformance.map((dept, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary/10 rounded-lg p-2">
                        <BarChart3 className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{dept.department}</p>
                        <p className="text-sm text-muted-foreground">
                          ${dept.revenue.toLocaleString()} / ${dept.target.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-medium">{dept.efficiency}%</p>
                        <p className="text-sm text-muted-foreground">Efficiency</p>
                      </div>
                      <Badge
                        variant={
                          dept.efficiency >= 100 ? "default" : dept.efficiency >= 90 ? "secondary" : "destructive"
                        }
                      >
                        {dept.efficiency >= 100 ? "Exceeding" : dept.efficiency >= 90 ? "On Track" : "Below Target"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Growth</CardTitle>
                <CardDescription>Year-over-year revenue comparison</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]} />
                    <Bar dataKey="revenue" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Targets</CardTitle>
                <CardDescription>Progress towards annual revenue goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Annual Target</span>
                    <span>${kpiData.revenue.target.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Current</span>
                    <span>${kpiData.revenue.current.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${kpiData.revenue.targetProgress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{kpiData.revenue.targetProgress}% Complete</span>
                    <span>${(kpiData.revenue.target - kpiData.revenue.current).toLocaleString()} Remaining</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Expense Analysis</CardTitle>
              <CardDescription>Detailed breakdown of business expenses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {expenseBreakdown.map((expense, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: expense.color }}></div>
                      <span className="font-medium">{expense.name}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="font-bold">${expense.value.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground">
                        {((expense.value / expenseBreakdown.reduce((sum, e) => sum + e.value, 0)) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Profit Margin</CardTitle>
                <CardDescription>Net profit as percentage of revenue</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-success">{kpiData.profit.margin}%</div>
                <p className="text-sm text-muted-foreground">Industry average: 28%</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Cash Runway</CardTitle>
                <CardDescription>Months of operation at current burn rate</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{kpiData.cashFlow.runway}</div>
                <p className="text-sm text-muted-foreground">Months remaining</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Customer Growth</CardTitle>
                <CardDescription>Year-over-year customer acquisition</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-success">+{kpiData.customers.growth}%</div>
                <p className="text-sm text-muted-foreground">150 new customers</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
