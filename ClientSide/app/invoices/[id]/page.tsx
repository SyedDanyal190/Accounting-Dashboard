"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { ArrowLeft, Download, Edit, Send, Copy, CheckCircle, Clock, AlertCircle, FileText } from "lucide-react"

// Sample invoice data - in real app this would come from API/database
const invoiceData = {
  id: "INV-001",
  status: "paid",
  client: {
    name: "ABC Corporation",
    email: "contact@abccorp.com",
    address: "123 Business St\nSuite 100\nNew York, NY 10001",
  },
  company: {
    name: "AccounTech Solutions",
    email: "billing@accountech.com",
    address: "456 Tech Avenue\nFloor 5\nSan Francisco, CA 94105",
    phone: "+1 (555) 123-4567",
  },
  invoiceNumber: "INV-001",
  issueDate: "2023-12-15",
  dueDate: "2024-01-15",
  paidDate: "2024-01-10",
  items: [
    {
      description: "Web Development Services - Frontend",
      quantity: 40,
      rate: 85,
      amount: 3400,
    },
    {
      description: "Web Development Services - Backend",
      quantity: 20,
      rate: 90,
      amount: 1800,
    },
  ],
  subtotal: 5200,
  taxRate: 0.1,
  taxAmount: 520,
  total: 5720,
  notes: "Thank you for your business! Please remit payment within 30 days.",
  terms: "Payment is due within 30 days of invoice date. Late payments may incur additional fees.",
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "paid":
      return <CheckCircle className="h-4 w-4 text-primary" />
    case "pending":
    case "sent":
      return <Clock className="h-4 w-4 text-secondary" />
    case "overdue":
      return <AlertCircle className="h-4 w-4 text-destructive" />
    default:
      return <FileText className="h-4 w-4 text-muted-foreground" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "paid":
      return "bg-primary/10 text-primary border-primary/20"
    case "pending":
      return "bg-secondary/10 text-secondary-foreground border-secondary/20"
    case "overdue":
      return "bg-destructive/10 text-destructive border-destructive/20"
    case "draft":
      return "bg-muted text-muted-foreground border-muted-foreground/20"
    case "sent":
      return "bg-accent/10 text-accent-foreground border-accent/20"
    default:
      return "bg-muted text-muted-foreground border-muted-foreground/20"
  }
}

export default function InvoiceDetailPage({ params }: { params: { id: string } }) {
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
                  <a href="/invoices">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Invoices
                  </a>
                </Button>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Invoice {invoiceData.invoiceNumber}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    {getStatusIcon(invoiceData.status)}
                    <Badge className={getStatusColor(invoiceData.status)}>
                      {invoiceData.status.charAt(0).toUpperCase() + invoiceData.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="outline" size="sm">
                  <Send className="h-4 w-4 mr-2" />
                  Send Invoice
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href={`/invoices/${params.id}/edit`}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </a>
                </Button>
                <Button variant="outline" size="sm">
                  <Copy className="h-4 w-4 mr-2" />
                  Duplicate
                </Button>
              </div>
            </div>

            {/* Invoice Content */}
            <Card>
              <CardContent className="p-8">
                {/* Header Section */}
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h2 className="text-2xl font-bold text-primary mb-2">{invoiceData.company.name}</h2>
                    <div className="text-sm text-muted-foreground whitespace-pre-line">
                      {invoiceData.company.address}
                    </div>
                    <div className="text-sm text-muted-foreground mt-2">
                      <p>{invoiceData.company.email}</p>
                      <p>{invoiceData.company.phone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <h3 className="text-xl font-bold mb-2">INVOICE</h3>
                    <div className="text-sm space-y-1">
                      <p>
                        <span className="font-medium">Invoice #:</span> {invoiceData.invoiceNumber}
                      </p>
                      <p>
                        <span className="font-medium">Issue Date:</span>{" "}
                        {new Date(invoiceData.issueDate).toLocaleDateString()}
                      </p>
                      <p>
                        <span className="font-medium">Due Date:</span>{" "}
                        {new Date(invoiceData.dueDate).toLocaleDateString()}
                      </p>
                      {invoiceData.paidDate && (
                        <p>
                          <span className="font-medium">Paid Date:</span>{" "}
                          {new Date(invoiceData.paidDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bill To Section */}
                <div className="mb-8">
                  <h4 className="font-semibold mb-2">Bill To:</h4>
                  <div className="text-sm">
                    <p className="font-medium">{invoiceData.client.name}</p>
                    <div className="text-muted-foreground whitespace-pre-line">{invoiceData.client.address}</div>
                    <p className="text-muted-foreground mt-1">{invoiceData.client.email}</p>
                  </div>
                </div>

                {/* Items Table */}
                <div className="mb-8">
                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-muted px-4 py-3 grid grid-cols-12 gap-4 font-medium text-sm">
                      <div className="col-span-6">Description</div>
                      <div className="col-span-2 text-center">Quantity</div>
                      <div className="col-span-2 text-center">Rate</div>
                      <div className="col-span-2 text-right">Amount</div>
                    </div>
                    {invoiceData.items.map((item, index) => (
                      <div key={index} className="px-4 py-3 grid grid-cols-12 gap-4 border-t text-sm">
                        <div className="col-span-6">{item.description}</div>
                        <div className="col-span-2 text-center">{item.quantity}</div>
                        <div className="col-span-2 text-center">${item.rate.toFixed(2)}</div>
                        <div className="col-span-2 text-right font-medium">${item.amount.toFixed(2)}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Totals Section */}
                <div className="flex justify-end mb-8">
                  <div className="w-64 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>${invoiceData.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax ({(invoiceData.taxRate * 100).toFixed(0)}%):</span>
                      <span>${invoiceData.taxAmount.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span>${invoiceData.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Notes and Terms */}
                {invoiceData.notes && (
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2">Notes:</h4>
                    <p className="text-sm text-muted-foreground">{invoiceData.notes}</p>
                  </div>
                )}

                {invoiceData.terms && (
                  <div>
                    <h4 className="font-semibold mb-2">Terms & Conditions:</h4>
                    <p className="text-sm text-muted-foreground">{invoiceData.terms}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment History */}
            {invoiceData.status === "paid" && (
              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>Payment details for this invoice</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">Payment Received</p>
                        <p className="text-sm text-muted-foreground">
                          Paid on {new Date(invoiceData.paidDate!).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">${invoiceData.total.toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">Full Payment</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
