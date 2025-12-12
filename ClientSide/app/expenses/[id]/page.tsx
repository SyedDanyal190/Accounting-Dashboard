"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import {
  ArrowLeft,
  Download,
  Edit,
  CheckCircle,
  Clock,
  XCircle,
  Receipt,
  Eye,
  Briefcase,
  Calendar,
  CreditCard,
  Building,
  FileText,
} from "lucide-react"

// Sample expense data - in real app this would come from API/database
const expenseData = {
  id: "EXP-001",
  description: "Office supplies - Stationery and printing materials",
  amount: 245.5,
  category: "Office Supplies",
  date: "2024-01-15",
  vendor: "Office Depot",
  status: "approved",
  paymentMethod: "Company Card",
  submittedBy: "John Doe",
  submittedDate: "2024-01-15",
  approvedBy: "Jane Smith",
  approvedDate: "2024-01-16",
  notes: "Monthly office supplies purchase including printer paper, pens, and folders for the marketing team.",
  receipts: [
    {
      id: "1",
      name: "office-depot-receipt.pdf",
      size: "245 KB",
      type: "PDF",
    },
    {
      id: "2",
      name: "items-photo.jpg",
      size: "1.2 MB",
      type: "Image",
    },
  ],
  project: "Marketing Campaign Q1",
  billable: true,
  reimbursable: true,
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "approved":
      return <CheckCircle className="h-4 w-4 text-primary" />
    case "pending":
      return <Clock className="h-4 w-4 text-secondary" />
    case "rejected":
      return <XCircle className="h-4 w-4 text-destructive" />
    default:
      return <FileText className="h-4 w-4 text-muted-foreground" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "approved":
      return "bg-primary/10 text-primary border-primary/20"
    case "pending":
      return "bg-secondary/10 text-secondary-foreground border-secondary/20"
    case "rejected":
      return "bg-destructive/10 text-destructive border-destructive/20"
    default:
      return "bg-muted text-muted-foreground border-muted-foreground/20"
  }
}

export default function ExpenseDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" asChild>
                  <a href="/expenses">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Expenses
                  </a>
                </Button>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Expense {expenseData.id}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    {getStatusIcon(expenseData.status)}
                    <Badge className={getStatusColor(expenseData.status)}>
                      {expenseData.status.charAt(0).toUpperCase() + expenseData.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href={`/expenses/${params.id}/edit`}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Expense Details */}
                <Card>
                  <CardHeader>
                    <CardTitle>Expense Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <Briefcase className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Description</p>
                            <p className="font-medium">{expenseData.description}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-secondary/10 rounded-lg">
                            <Calendar className="h-4 w-4 text-secondary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Date</p>
                            <p className="font-medium">{new Date(expenseData.date).toLocaleDateString()}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-accent/10 rounded-lg">
                            <Building className="h-4 w-4 text-accent-foreground" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Vendor</p>
                            <p className="font-medium">{expenseData.vendor}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <span className="text-sm font-bold text-primary">$</span>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Amount</p>
                            <p className="font-bold text-lg">${expenseData.amount.toFixed(2)}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-secondary/10 rounded-lg">
                            <FileText className="h-4 w-4 text-secondary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Category</p>
                            <p className="font-medium">{expenseData.category}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-accent/10 rounded-lg">
                            <CreditCard className="h-4 w-4 text-accent-foreground" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Payment Method</p>
                            <p className="font-medium">{expenseData.paymentMethod}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {expenseData.notes && (
                      <>
                        <Separator />
                        <div>
                          <h4 className="font-semibold mb-2">Notes</h4>
                          <p className="text-sm text-muted-foreground">{expenseData.notes}</p>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>

                {/* Receipts */}
                <Card>
                  <CardHeader>
                    <CardTitle>Receipts & Documents</CardTitle>
                    <CardDescription>Uploaded supporting documents</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {expenseData.receipts.map((receipt) => (
                        <div key={receipt.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Receipt className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="font-medium text-sm">{receipt.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {receipt.type} • {receipt.size}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Status & Approval */}
                <Card>
                  <CardHeader>
                    <CardTitle>Status & Approval</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Submitted by</p>
                        <p className="font-medium">{expenseData.submittedBy}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(expenseData.submittedDate).toLocaleDateString()}
                        </p>
                      </div>

                      {expenseData.status === "approved" && (
                        <div>
                          <p className="text-sm text-muted-foreground">Approved by</p>
                          <p className="font-medium">{expenseData.approvedBy}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(expenseData.approvedDate!).toLocaleDateString()}
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Additional Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Additional Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {expenseData.project && (
                      <div>
                        <p className="text-sm text-muted-foreground">Project</p>
                        <p className="font-medium">{expenseData.project}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Billable</span>
                      <Badge variant={expenseData.billable ? "default" : "secondary"}>
                        {expenseData.billable ? "Yes" : "No"}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Reimbursable</span>
                      <Badge variant={expenseData.reimbursable ? "default" : "secondary"}>
                        {expenseData.reimbursable ? "Yes" : "No"}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-transparent" variant="outline">
                      Duplicate Expense
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      Create Similar
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      Export to PDF
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
