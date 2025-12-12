"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  CreditCard,
  FileText,
  Receipt,
  Building2,
  BarChart3,
  Users,
  Calendar,
  Download,
  Plus,
} from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"

// Sample data for charts
const monthlyData = [
  { month: "Jan", income: 45000, expenses: 32000, profit: 13000 },
  { month: "Feb", income: 52000, expenses: 35000, profit: 17000 },
  { month: "Mar", income: 48000, expenses: 38000, profit: 10000 },
  { month: "Apr", income: 61000, expenses: 42000, profit: 19000 },
  { month: "May", income: 55000, expenses: 39000, profit: 16000 },
  { month: "Jun", income: 67000, expenses: 45000, profit: 22000 },
]

const expenseCategories = [
  { name: "Office Supplies", value: 12000, color: "var(--color-chart-1)" },
  { name: "Marketing", value: 18000, color: "var(--color-chart-2)" },
  { name: "Utilities", value: 8000, color: "var(--color-chart-3)" },
  { name: "Travel", value: 15000, color: "var(--color-chart-4)" },
  { name: "Software", value: 22000, color: "var(--color-chart-5)" },
]

const cashFlowData = [
  { week: "Week 1", inflow: 15000, outflow: 12000 },
  { week: "Week 2", inflow: 18000, outflow: 14000 },
  { week: "Week 3", inflow: 22000, outflow: 16000 },
  { week: "Week 4", inflow: 19000, outflow: 13000 },
]

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header Section */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
                <p className="text-muted-foreground mt-1">Welcome back! Here's your financial summary.</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  This Month
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Transaction
                </Button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Income</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">$348,000</div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <TrendingUp className="h-3 w-3 mr-1 text-primary" />
                    +12.5% from last month
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">$231,000</div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <TrendingUp className="h-3 w-3 mr-1 text-destructive" />
                    +8.2% from last month
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">$117,000</div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <TrendingUp className="h-3 w-3 mr-1 text-primary" />
                    +18.7% from last month
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Cash Flow</CardTitle>
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-secondary">$74,000</div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <TrendingUp className="h-3 w-3 mr-1 text-secondary" />
                    +5.3% from last month
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue vs Expenses Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Revenue vs Expenses</CardTitle>
                  <CardDescription>Monthly comparison of income and expenses</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      income: {
                        label: "Income",
                        color: "var(--color-chart-1)",
                      },
                      expenses: {
                        label: "Expenses",
                        color: "var(--color-chart-3)",
                      },
                      profit: {
                        label: "Profit",
                        color: "var(--color-chart-2)",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend />
                        <Bar dataKey="income" fill="var(--color-chart-1)" name="Income" />
                        <Bar dataKey="expenses" fill="var(--color-chart-3)" name="Expenses" />
                        <Bar dataKey="profit" fill="var(--color-chart-2)" name="Profit" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Expense Categories Pie Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Expense Categories</CardTitle>
                  <CardDescription>Breakdown of expenses by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      value: {
                        label: "Amount",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={expenseCategories}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {expenseCategories.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            {/* Cash Flow and Recent Transactions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Cash Flow Chart */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Cash Flow Trend</CardTitle>
                  <CardDescription>Weekly cash inflow vs outflow</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      inflow: {
                        label: "Cash Inflow",
                        color: "var(--color-chart-1)",
                      },
                      outflow: {
                        label: "Cash Outflow",
                        color: "var(--color-chart-3)",
                      },
                    }}
                    className="h-[250px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={cashFlowData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="inflow"
                          stroke="var(--color-chart-1)"
                          strokeWidth={2}
                          name="Cash Inflow"
                        />
                        <Line
                          type="monotone"
                          dataKey="outflow"
                          stroke="var(--color-chart-3)"
                          strokeWidth={2}
                          name="Cash Outflow"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks and shortcuts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Create Invoice
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Receipt className="h-4 w-4 mr-2" />
                    Add Expense
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Record Payment
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Reports
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Manage Clients
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest financial activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      type: "income",
                      description: "Payment from ABC Corp",
                      amount: "+$5,200",
                      date: "2 hours ago",
                      status: "completed",
                    },
                    {
                      type: "expense",
                      description: "Office supplies purchase",
                      amount: "-$340",
                      date: "5 hours ago",
                      status: "completed",
                    },
                    {
                      type: "income",
                      description: "Consulting fee - XYZ Ltd",
                      amount: "+$2,800",
                      date: "1 day ago",
                      status: "pending",
                    },
                    {
                      type: "expense",
                      description: "Software subscription",
                      amount: "-$99",
                      date: "2 days ago",
                      status: "completed",
                    },
                    {
                      type: "income",
                      description: "Product sales revenue",
                      amount: "+$1,450",
                      date: "3 days ago",
                      status: "completed",
                    },
                  ].map((transaction, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-full ${
                            transaction.type === "income" ? "bg-primary/10" : "bg-destructive/10"
                          }`}
                        >
                          {transaction.type === "income" ? (
                            <TrendingUp
                              className={`h-4 w-4 ${transaction.type === "income" ? "text-primary" : "text-destructive"}`}
                            />
                          ) : (
                            <TrendingDown
                              className={`h-4 w-4 ${transaction.type === "income" ? "text-primary" : "text-destructive"}`}
                            />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                          {transaction.status}
                        </Badge>
                        <span
                          className={`font-semibold ${
                            transaction.type === "income" ? "text-primary" : "text-destructive"
                          }`}
                        >
                          {transaction.amount}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
