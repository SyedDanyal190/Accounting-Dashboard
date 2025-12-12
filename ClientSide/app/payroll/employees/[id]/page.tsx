import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Edit, Download, DollarSign, Calendar, FileText, TrendingUp } from "lucide-react"

const employeeData = {
  id: 1,
  name: "John Smith",
  email: "john.smith@company.com",
  phone: "+1 (555) 123-4567",
  position: "Senior Developer",
  department: "Engineering",
  hireDate: "2023-01-15",
  status: "Active",
  salary: 95000,
  payFrequency: "Monthly",
  taxWithholding: "Single, 2 allowances",
  benefits: ["Health Insurance", "401k", "Dental", "Vision"],
  ytdSummary: {
    grossPay: 95000,
    federalTax: 14250,
    stateTax: 4750,
    socialSecurity: 5890,
    medicare: 1378,
    netPay: 68732,
  },
  recentPayStubs: [
    { date: "2024-12-31", grossPay: 7917, netPay: 5728, status: "Paid" },
    { date: "2024-11-30", grossPay: 7917, netPay: 5728, status: "Paid" },
    { date: "2024-10-31", grossPay: 7917, netPay: 5728, status: "Paid" },
    { date: "2024-09-30", grossPay: 7917, netPay: 5728, status: "Paid" },
  ],
  expenses: [
    { date: "2024-12-15", description: "Client Meeting Travel", amount: 245, status: "Approved" },
    { date: "2024-12-10", description: "Software License", amount: 99, status: "Approved" },
    { date: "2024-11-28", description: "Conference Registration", amount: 450, status: "Pending" },
  ],
}

export default function EmployeeDetailPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Payroll
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{employeeData.name}</h1>
            <p className="text-muted-foreground">
              {employeeData.position} • {employeeData.department}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Edit className="mr-2 h-4 w-4" />
            Edit Employee
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Generate Pay Stub
          </Button>
        </div>
      </div>

      {/* Employee Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Annual Salary</CardTitle>
            <DollarSign className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${employeeData.salary.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{employeeData.payFrequency} payments</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">YTD Gross</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${employeeData.ytdSummary.grossPay.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Year to date</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">YTD Net</CardTitle>
            <DollarSign className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${employeeData.ytdSummary.netPay.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">After deductions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hire Date</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Date(employeeData.hireDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </div>
            <p className="text-xs text-muted-foreground">{new Date(employeeData.hireDate).getFullYear()} • 2 years</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="paystubs">Pay Stubs</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="benefits">Benefits</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Personal Information */}
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Employee contact and basic details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Full Name</span>
                  <span>{employeeData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Email</span>
                  <span>{employeeData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Phone</span>
                  <span>{employeeData.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Department</span>
                  <span>{employeeData.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Position</span>
                  <span>{employeeData.position}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Status</span>
                  <Badge variant="default">{employeeData.status}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* YTD Tax Summary */}
            <Card>
              <CardHeader>
                <CardTitle>YTD Tax Summary</CardTitle>
                <CardDescription>Year-to-date tax withholdings and deductions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Gross Pay</span>
                  <span className="font-semibold">${employeeData.ytdSummary.grossPay.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Federal Tax</span>
                  <span className="text-destructive">-${employeeData.ytdSummary.federalTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">State Tax</span>
                  <span className="text-destructive">-${employeeData.ytdSummary.stateTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Social Security</span>
                  <span className="text-destructive">-${employeeData.ytdSummary.socialSecurity.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Medicare</span>
                  <span className="text-destructive">-${employeeData.ytdSummary.medicare.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t pt-4">
                  <span className="font-semibold">Net Pay</span>
                  <span className="font-bold text-success">${employeeData.ytdSummary.netPay.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="paystubs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pay Stub History</CardTitle>
              <CardDescription>Recent salary payments and details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {employeeData.recentPayStubs.map((stub, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary/10 rounded-lg p-2">
                        <FileText className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Pay Period: {new Date(stub.date).toLocaleDateString()}</p>
                        <p className="text-sm text-muted-foreground">Monthly salary payment</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="font-medium">${stub.grossPay.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Gross pay</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-success">${stub.netPay.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Net pay</p>
                      </div>
                      <Badge variant="default">{stub.status}</Badge>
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
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Employee Expenses</CardTitle>
                  <CardDescription>Submitted expense reports and reimbursements</CardDescription>
                </div>
                <Button>
                  <FileText className="mr-2 h-4 w-4" />
                  Submit Expense
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {employeeData.expenses.map((expense, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{expense.description}</p>
                      <p className="text-sm text-muted-foreground">
                        Submitted on {new Date(expense.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="font-bold">${expense.amount.toLocaleString()}</span>
                      <Badge variant={expense.status === "Approved" ? "default" : "secondary"}>{expense.status}</Badge>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benefits" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Employee Benefits</CardTitle>
              <CardDescription>Current benefit enrollments and coverage</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {employeeData.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-success/10 rounded-lg p-2">
                        <FileText className="h-4 w-4 text-success" />
                      </div>
                      <span className="font-medium">{benefit}</span>
                    </div>
                    <Badge variant="default">Active</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
