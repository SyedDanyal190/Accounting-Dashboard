import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, DollarSign, Calendar, Plus, Search, Filter, Download } from "lucide-react"

const employees = [
  {
    id: 1,
    name: "John Smith",
    position: "Senior Developer",
    department: "Engineering",
    salary: 95000,
    status: "Active",
    lastPayroll: "2024-12-31",
    ytdGross: 95000,
    ytdTax: 19000,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    position: "Marketing Manager",
    department: "Marketing",
    salary: 75000,
    status: "Active",
    lastPayroll: "2024-12-31",
    ytdGross: 75000,
    ytdTax: 15000,
  },
  {
    id: 3,
    name: "Mike Davis",
    position: "Accountant",
    department: "Finance",
    salary: 65000,
    status: "Active",
    lastPayroll: "2024-12-31",
    ytdGross: 65000,
    ytdTax: 13000,
  },
  {
    id: 4,
    name: "Emily Wilson",
    position: "HR Specialist",
    department: "Human Resources",
    salary: 58000,
    status: "Active",
    lastPayroll: "2024-12-31",
    ytdGross: 58000,
    ytdTax: 11600,
  },
]

const payrollSummary = {
  totalEmployees: 4,
  totalMonthlySalary: 24417,
  totalYtdGross: 293000,
  totalYtdTax: 58600,
  nextPayrollDate: "2025-01-31",
}

export default function PayrollPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payroll Management</h1>
          <p className="text-muted-foreground">Manage employee salaries, benefits, and payroll processing</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Payroll
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Employee
          </Button>
        </div>
      </div>

      {/* Payroll Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{payrollSummary.totalEmployees}</div>
            <p className="text-xs text-muted-foreground">Active employees</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Payroll</CardTitle>
            <DollarSign className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${payrollSummary.totalMonthlySalary.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total monthly cost</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">YTD Gross Pay</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${payrollSummary.totalYtdGross.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Year to date total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Payroll</CardTitle>
            <Calendar className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Jan 31</div>
            <p className="text-xs text-muted-foreground">Next processing date</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="cursor-pointer transition-colors hover:bg-muted/50">
          <CardHeader>
            <CardTitle className="text-lg">Process Payroll</CardTitle>
            <CardDescription>Run payroll for current period</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Process January 2025</Button>
          </CardContent>
        </Card>
        <Card className="cursor-pointer transition-colors hover:bg-muted/50">
          <CardHeader>
            <CardTitle className="text-lg">Generate Pay Stubs</CardTitle>
            <CardDescription>Create salary slips for employees</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              Generate Stubs
            </Button>
          </CardContent>
        </Card>
        <Card className="cursor-pointer transition-colors hover:bg-muted/50">
          <CardHeader>
            <CardTitle className="text-lg">Tax Reports</CardTitle>
            <CardDescription>View payroll tax summaries</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              View Reports
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Employee List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Employee Directory</CardTitle>
              <CardDescription>Manage employee information and payroll details</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search employees..." className="pl-8 w-64" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Depts</SelectItem>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="hr">HR</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {employees.map((employee) => (
              <div key={employee.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 rounded-full p-2">
                    <Users className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{employee.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {employee.position} • {employee.department}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <p className="font-medium">${employee.salary.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Annual salary</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${employee.ytdGross.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">YTD gross</p>
                  </div>
                  <Badge variant={employee.status === "Active" ? "default" : "secondary"}>{employee.status}</Badge>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      View
                    </Button>
                    <Button size="sm">Pay Stub</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
