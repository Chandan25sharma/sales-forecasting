'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  FileText,
  Download,
  Calendar as CalendarIcon,
  Filter,
  TrendingUp,
  Users,
  ShoppingCart,
  DollarSign,
  Eye,
  Mail
} from 'lucide-react';
import { format } from 'date-fns';

// Mock report data
const dailySalesData = [
  { date: '2025-07-01', sales: 45000, transactions: 120, customers: 85, products_sold: 340 },
  { date: '2025-07-02', sales: 52000, transactions: 135, customers: 92, products_sold: 380 },
  { date: '2025-07-03', sales: 48000, transactions: 128, customers: 88, products_sold: 355 },
  { date: '2025-07-04', sales: 55000, transactions: 142, customers: 98, products_sold: 395 },
  { date: '2025-07-05', sales: 51000, transactions: 138, customers: 95, products_sold: 375 },
  { date: '2025-07-06', sales: 49000, transactions: 132, customers: 89, products_sold: 365 },
  { date: '2025-07-07', sales: 53000, transactions: 140, customers: 96, products_sold: 385 }
];

const monthlySalesData = [
  { month: 'Jan 2025', sales: 1200000, transactions: 3200, growth: 8.5, target: 1150000 },
  { month: 'Feb 2025', sales: 1350000, transactions: 3600, growth: 12.5, target: 1300000 },
  { month: 'Mar 2025', sales: 1480000, transactions: 3950, growth: 9.6, target: 1450000 },
  { month: 'Apr 2025', sales: 1620000, transactions: 4200, growth: 9.5, target: 1580000 },
  { month: 'May 2025', sales: 1750000, transactions: 4500, growth: 8.0, target: 1700000 },
  { month: 'Jun 2025', sales: 1890000, transactions: 4850, growth: 8.0, target: 1850000 }
];

const yearlySalesData = [
  { year: '2021', sales: 12500000, growth: 0, customers: 15000 },
  { year: '2022', sales: 14200000, growth: 13.6, customers: 17500 },
  { year: '2023', sales: 16800000, growth: 18.3, customers: 20200 },
  { year: '2024', sales: 19500000, growth: 16.1, customers: 23800 },
  { year: '2025', sales: 22200000, growth: 13.8, customers: 26500 }
];

const productPerformanceData = [
  { product: 'Product A', sales: 450000, quantity: 15000, margin: 23.5, category: 'Category 1' },
  { product: 'Product B', sales: 380000, quantity: 12800, margin: 19.2, category: 'Category 2' },
  { product: 'Product C', sales: 320000, quantity: 11200, margin: 21.8, category: 'Category 1' },
  { product: 'Product D', sales: 285000, quantity: 9500, margin: 18.7, category: 'Category 3' },
  { product: 'Product E', sales: 240000, quantity: 8600, margin: 22.1, category: 'Category 2' }
];

const regionPerformanceData = [
  { region: 'North', sales: 3200000, branches: 12, customers: 4500, growth: 14.2 },
  { region: 'South', sales: 4100000, branches: 15, customers: 5800, growth: 18.7 },
  { region: 'East', sales: 2800000, branches: 10, customers: 3200, growth: 9.5 },
  { region: 'West', sales: 3600000, branches: 13, customers: 4900, growth: 12.8 },
  { region: 'Central', sales: 3400000, branches: 11, customers: 4200, growth: 11.3 }
];

const savedReports = [
  { id: 1, name: 'Monthly Sales Summary', type: 'Monthly', created: '2025-07-10', schedule: 'Monthly' },
  { id: 2, name: 'Regional Performance', type: 'Custom', created: '2025-07-08', schedule: 'Weekly' },
  { id: 3, name: 'Product Analysis Q2', type: 'Quarterly', created: '2025-07-05', schedule: 'None' },
  { id: 4, name: 'Daily Sales Tracker', type: 'Daily', created: '2025-07-12', schedule: 'Daily' }
];

export default function Reports() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [reportType, setReportType] = useState('daily');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [dateRange, setDateRange] = useState('last30days');

  const generateReport = () => {
    // Simulate report generation
    console.log('Generating report...');
  };

  const exportReport = (format: string) => {
    // Simulate report export
    console.log(`Exporting report as ${format}...`);
  };

  const scheduleReport = () => {
    // Simulate report scheduling
    console.log('Scheduling report...');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports & Analytics</h1>
          <p className="text-muted-foreground">Generate comprehensive business reports and insights</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={scheduleReport}>
            <Mail className="h-4 w-4 mr-2" />
            Schedule Report
          </Button>
          <Button size="sm" onClick={generateReport}>
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Report Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Report Configuration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="text-sm font-medium">Report Type</label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily Report</SelectItem>
                  <SelectItem value="monthly">Monthly Report</SelectItem>
                  <SelectItem value="yearly">Yearly Report</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Date Range</label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="last7days">Last 7 Days</SelectItem>
                  <SelectItem value="last30days">Last 30 Days</SelectItem>
                  <SelectItem value="last90days">Last 90 Days</SelectItem>
                  <SelectItem value="thisyear">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Branch</label>
              <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Branches</SelectItem>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="bangalore">Bangalore</SelectItem>
                  <SelectItem value="chennai">Chennai</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Region</label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="north">North</SelectItem>
                  <SelectItem value="south">South</SelectItem>
                  <SelectItem value="east">East</SelectItem>
                  <SelectItem value="west">West</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end gap-2">
              <Button variant="outline" size="sm" onClick={() => exportReport('pdf')}>
                <Download className="h-4 w-4 mr-2" />
                PDF
              </Button>
              <Button variant="outline" size="sm" onClick={() => exportReport('excel')}>
                <Download className="h-4 w-4 mr-2" />
                Excel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Tabs */}
      <Tabs defaultValue="daily" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="daily">Daily Reports</TabsTrigger>
          <TabsTrigger value="monthly">Monthly Reports</TabsTrigger>
          <TabsTrigger value="yearly">Yearly Reports</TabsTrigger>
          <TabsTrigger value="custom">Custom Reports</TabsTrigger>
        </TabsList>

        {/* Daily Reports */}
        <TabsContent value="daily" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹53,000</div>
                <p className="text-xs text-muted-foreground">+8.1% from yesterday</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Transactions</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">140</div>
                <p className="text-xs text-muted-foreground">+6.1% from yesterday</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Customers</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">96</div>
                <p className="text-xs text-muted-foreground">+2.1% from yesterday</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Products Sold</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">385</div>
                <p className="text-xs text-muted-foreground">+5.4% from yesterday</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Daily Sales Trend (Last 7 Days)</CardTitle>
              <CardDescription>Daily performance overview</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailySalesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tickFormatter={(value) => format(new Date(value), 'MMM dd')} />
                  <YAxis />
                  <Tooltip
                    labelFormatter={(value) => format(new Date(value), 'MMMM dd, yyyy')}
                    formatter={(value) => [`₹${value.toLocaleString()}`, 'Sales']}
                  />
                  <Line type="monotone" dataKey="sales" stroke="#0088FE" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Daily Sales Details</CardTitle>
              <CardDescription>Detailed breakdown of daily performance</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Sales</TableHead>
                    <TableHead>Transactions</TableHead>
                    <TableHead>Customers</TableHead>
                    <TableHead>Products Sold</TableHead>
                    <TableHead>Avg. Transaction</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dailySalesData.map((day) => (
                    <TableRow key={day.date}>
                      <TableCell>{format(new Date(day.date), 'MMM dd, yyyy')}</TableCell>
                      <TableCell>₹{day.sales.toLocaleString()}</TableCell>
                      <TableCell>{day.transactions}</TableCell>
                      <TableCell>{day.customers}</TableCell>
                      <TableCell>{day.products_sold}</TableCell>
                      <TableCell>₹{Math.round(day.sales / day.transactions).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Monthly Reports */}
        <TabsContent value="monthly" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Sales Performance</CardTitle>
              <CardDescription>Monthly targets vs actual performance</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={monthlySalesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, '']} />
                  <Legend />
                  <Bar dataKey="target" fill="#E0E7FF" name="Target" />
                  <Bar dataKey="sales" fill="#0088FE" name="Actual Sales" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Growth Trend</CardTitle>
                <CardDescription>Month-over-month growth percentage</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlySalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}%`, 'Growth']} />
                    <Line type="monotone" dataKey="growth" stroke="#00C49F" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Summary</CardTitle>
                <CardDescription>Key metrics for the current period</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Month</TableHead>
                      <TableHead>Sales</TableHead>
                      <TableHead>Growth</TableHead>
                      <TableHead>Target Achievement</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {monthlySalesData.slice(-3).map((month) => (
                      <TableRow key={month.month}>
                        <TableCell>{month.month}</TableCell>
                        <TableCell>₹{month.sales.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant={month.growth > 10 ? "default" : "secondary"}>
                            +{month.growth}%
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={month.sales > month.target ? "default" : "destructive"}>
                            {Math.round((month.sales / month.target) * 100)}%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Yearly Reports */}
        <TabsContent value="yearly" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Yearly Sales Performance</CardTitle>
              <CardDescription>Year-over-year growth and performance trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={yearlySalesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Sales']} />
                  <Bar dataKey="sales" fill="#0088FE" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Regional Performance</CardTitle>
                <CardDescription>Sales performance by region</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Region</TableHead>
                      <TableHead>Sales</TableHead>
                      <TableHead>Branches</TableHead>
                      <TableHead>Growth</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {regionPerformanceData.map((region) => (
                      <TableRow key={region.region}>
                        <TableCell className="font-medium">{region.region}</TableCell>
                        <TableCell>₹{region.sales.toLocaleString()}</TableCell>
                        <TableCell>{region.branches}</TableCell>
                        <TableCell>
                          <Badge variant={region.growth > 12 ? "default" : "secondary"}>
                            +{region.growth}%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Product Performance</CardTitle>
                <CardDescription>Top performing products by sales</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Sales</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Margin</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productPerformanceData.map((product) => (
                      <TableRow key={product.product}>
                        <TableCell className="font-medium">{product.product}</TableCell>
                        <TableCell>₹{product.sales.toLocaleString()}</TableCell>
                        <TableCell>{product.quantity.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant={product.margin > 20 ? "default" : "secondary"}>
                            {product.margin}%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Custom Reports */}
        <TabsContent value="custom" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Saved Reports</CardTitle>
              <CardDescription>Previously generated and scheduled reports</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Schedule</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {savedReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{report.type}</Badge>
                      </TableCell>
                      <TableCell>{report.created}</TableCell>
                      <TableCell>
                        <Badge variant={report.schedule !== 'None' ? "default" : "secondary"}>
                          {report.schedule}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Create Custom Report</CardTitle>
                <CardDescription>Build your own custom report</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Report Name</label>
                  <Input placeholder="Enter report name" />
                </div>
                <div>
                  <label className="text-sm font-medium">Date Range</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <label className="text-sm font-medium">Include Sections</label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button variant="outline" size="sm">Sales Summary</Button>
                    <Button variant="outline" size="sm">Product Analysis</Button>
                    <Button variant="outline" size="sm">Regional Data</Button>
                    <Button variant="outline" size="sm">Customer Insights</Button>
                  </div>
                </div>
                <Button className="w-full">Generate Custom Report</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Report Scheduling</CardTitle>
                <CardDescription>Automate report generation and delivery</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Frequency</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Email Recipients</label>
                  <Input placeholder="Enter email addresses" />
                </div>
                <div>
                  <label className="text-sm font-medium">Format</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">Schedule Report</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
