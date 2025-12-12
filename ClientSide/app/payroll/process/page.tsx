import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Play, Download, AlertTriangle, CheckCircle, Users } from "lucide-react"

const payrollRun = {
  period: "January 2025",
  payDate: "2025-01-31",
  employees: [
    {
      id: 1,
      name: "John Smith",
      department: "Engineering",
      grossPay: 7917,
      deductions: 2189,
      netPay: 5728,
      status: "Ready",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      department: "Marketing",
      grossPay: 6250,
      deductions: 1725,
      netPay: 4525,
      status: "Ready",
    },
    {
      id: 3,
      name: "Mike Davis",
      department: "Finance",
      grossPay: 5417,
      deductions: 1496,
      netPay: 3921,
      status: "Ready",
    },
    {
      id: 4,
      name: "Emily Wilson",
      department: "Human Resources",
      grossPay: 4833,
      deductions: 1335,
      netPay: 3498,
      status: "Review",
    },
  ],
  totals: {
    grossPay: 24417,
    totalDeductions: 6745,
    netPay: 17672,
  },
}

export default function ProcessPayrollPage() {
  const readyEmployees = payrollRun.employees.filter((emp) => emp.status === "Ready").length
  const reviewEmployees = payrollRun.employees.filter((emp) => emp.status === "Review").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Payroll
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Process Payroll</h1>
            <p className="text-muted-foreground">
              {payrollRun.period} • Pay Date: {new Date(payrollRun.payDate).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Summary
          </Button>
          <Button className="bg-success hover:bg-success/90">
            <Play className="mr-2 h-4 w-4" />
            Run Payroll
          </Button>
        </div>
      </div>

      {/* Payroll Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{payrollRun.employees.length}</div>
            <p className="text-xs text-muted-foreground">
              {readyEmployees} ready, {reviewEmployees} need review
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gross Pay</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${payrollRun.totals.grossPay.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total before deductions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Deductions</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${payrollRun.totals.totalDeductions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Taxes and benefits</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Pay</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${payrollRun.totals.netPay.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total to be paid</p>
          </CardContent>
        </Card>
      </div>

      {/* Pre-run Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>Pre-Payroll Checklist</CardTitle>
          <CardDescription>Complete these items before running payroll</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Checkbox id="timesheet" defaultChecked />
              <label htmlFor="timesheet" className="text-sm font-medium">
                All timesheets have been reviewed and approved
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox id="expenses" defaultChecked />
              <label htmlFor="expenses" className="text-sm font-medium">
                Employee expenses have been processed
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox id="benefits" defaultChecked />
              <label htmlFor="benefits" className="text-sm font-medium">
                Benefit deductions are up to date
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox id="banking" />
              <label htmlFor="banking" className="text-sm font-medium">
                Banking information has been verified
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox id="backup" />
              <label htmlFor="backup" className="text-sm font-medium">
                Payroll backup has been created
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Employee Payroll Details */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Employee Payroll Details</CardTitle>
              <CardDescription>Review individual employee calculations</CardDescription>
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Employees</SelectItem>
                <SelectItem value="ready">Ready Only</SelectItem>
                <SelectItem value="review">Needs Review</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {payrollRun.employees.map((employee) => (
              <div key={employee.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <Checkbox />
                  <div>
                    <p className="font-medium">{employee.name}</p>
                    <p className="text-sm text-muted-foreground">{employee.department}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <p className="font-medium">${employee.grossPay.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Gross</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-destructive">-${employee.deductions.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Deductions</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-success">${employee.netPay.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Net</p>
                  </div>
                  <Badge variant={employee.status === "Ready" ? "default" : "destructive"}>{employee.status}</Badge>
                  <Button size="sm" variant="outline">
                    Review
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Final Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Payroll Summary</CardTitle>
          <CardDescription>Final totals for {payrollRun.period}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-muted/50 p-6 rounded-lg space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium">Total Gross Pay</span>
              <span className="text-lg font-bold">${payrollRun.totals.grossPay.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium">Total Deductions</span>
              <span className="text-lg font-bold text-destructive">
                -${payrollRun.totals.totalDeductions.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center border-t pt-4">
              <span className="text-xl font-bold">Total Net Pay</span>
              <span className="text-2xl font-bold text-success">${payrollRun.totals.netPay.toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
