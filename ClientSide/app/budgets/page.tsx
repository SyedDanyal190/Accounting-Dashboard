import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, TrendingUp, TrendingDown, Target, CheckCircle } from "lucide-react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"

const budgetData = {
  period: "2025",
  totalBudget: 1200000,
  totalActual: 990000,
  variance: -210000,
  categories: [
    {
      name: "Revenue",
      budget: 1200000,
      actual: 990000,
      variance: -210000,
      percentage: 82.5,
      status: "warning",
    },
    {
      name: "Cost of Goods Sold",
      budget: 480000,
      actual: 340000,
      variance: 140000,
      percentage: 70.8,
      status: "success",
    },
    {
      name: "Salaries & Benefits",
      budget: 300000,
      actual: 293000,
      variance: 7000,
      percentage: 97.7,
      status: "success",
    },
    {
      name: "Marketing",
      budget: 60000,
      actual: 65000,
      variance: -5000,
      percentage: 108.3,
      status: "danger",
    },
    {
      name: "Operations",
      budget: 120000,
      actual: 98000,
      variance: 22000,
      percentage: 81.7,
      status: "success",
    },
    {
      name: "Technology",
      budget: 80000,
      actual: 75000,
      variance: 5000,
      percentage: 93.8,
      status: "success",
    },
  ],
}

const monthlyData = [
  { month: "Jan", budget: 100000, actual: 85000 },
  { month: "Feb", budget: 100000, actual: 92000 },
  { month: "Mar", budget: 100000, actual: 88000 },
  { month: "Apr", budget: 100000, actual: 95000 },
  { month: "May", budget: 100000, actual: 102000 },
  { month: "Jun", budget: 100000, actual: 98000 },
  { month: "Jul", budget: 100000, actual: 105000 },
  { month: "Aug", budget: 100000, actual: 97000 },
  { month: "Sep", budget: 100000, actual: 103000 },
  { month: "Oct", budget: 100000, actual: 99000 },
  { month: "Nov", budget: 100000, actual: 96000 },
  { month: "Dec", budget: 100000, actual: 90000 },
]

export default function BudgetsPage() {
  const budgetUtilization = ((budgetData.totalActual / budgetData.totalBudget) * 100).toFixed(1)
  const onTrackCategories = budgetData.categories.filter((cat) => cat.status === "success").length
  const overBudgetCategories = budgetData.categories.filter((cat) => cat.status === "danger").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Budget Management</h1>
          <p className="text-muted-foreground">
            Track budget performance and financial targets for {budgetData.period}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select defaultValue="2025">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Budget
          </Button>
        </div>
      </div>

      {/* Budget Overview Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${budgetData.totalBudget.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Annual budget target</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Actual Spend</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${budgetData.totalActual.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{budgetUtilization}% of budget used</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Variance</CardTitle>
            <TrendingDown className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">${Math.abs(budgetData.variance).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Under budget</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories On Track</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {onTrackCategories}/{budgetData.categories.length}
            </div>
            <p className="text-xs text-muted-foreground">{overBudgetCategories} over budget</p>
          </CardContent>
        </Card>
      </div>

      {/* Budget vs Actual Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Budget vs Actual</CardTitle>
          <CardDescription>Track monthly performance against budget targets</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]} />
              <Legend />
              <Bar dataKey="budget" fill="hsl(var(--primary))" name="Budget" />
              <Bar dataKey="actual" fill="hsl(var(--success))" name="Actual" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Budget Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Categories</CardTitle>
          <CardDescription>Detailed breakdown by category with variance analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {budgetData.categories.map((category, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium">{category.name}</h4>
                    <Badge
                      variant={
                        category.status === "success"
                          ? "default"
                          : category.status === "warning"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {category.percentage}%
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <span>Budget: ${category.budget.toLocaleString()}</span>
                    <span>Actual: ${category.actual.toLocaleString()}</span>
                    <span className={category.variance >= 0 ? "text-success" : "text-destructive"}>
                      Variance: {category.variance >= 0 ? "+" : ""}${category.variance.toLocaleString()}
                    </span>
                  </div>
                </div>
                <Progress value={category.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
