'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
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
  Cell,
  ComposedChart,
  AreaChart,
  Area
} from 'recharts';
import {
  Users,
  TrendingUp,
  Target,
  Calendar,
  Filter,
  Download,
  Search,
  User,
  Building2,
  ShoppingBag
} from 'lucide-react';

// Mock data for Modern Trade customers
const modernTradeCustomers = [
  {
    id: 1,
    name: 'Big Bazaar Mumbai',
    shortName: 'BB-MUM',
    branches: ['Mumbai', 'Pune'],
    totalSales: 450000,
    totalQuantity: 15000,
    targetSales: 500000,
    targetQuantity: 16000,
    completionPercentage: 90,
    lastOrderDate: '2025-07-10'
  },
  {
    id: 2,
    name: 'Reliance Fresh Delhi',
    shortName: 'RF-DEL',
    branches: ['Delhi', 'Gurgaon'],
    totalSales: 380000,
    totalQuantity: 12800,
    targetSales: 400000,
    targetQuantity: 13500,
    completionPercentage: 95,
    lastOrderDate: '2025-07-09'
  },
  {
    id: 3,
    name: 'Spencer\'s Bangalore',
    shortName: 'SP-BLR',
    branches: ['Bangalore'],
    totalSales: 320000,
    totalQuantity: 11200,
    targetSales: 350000,
    targetQuantity: 12000,
    completionPercentage: 91.4,
    lastOrderDate: '2025-07-08'
  }
];

// Mock data for Traditional Trade customers
const traditionalTradeCustomers = [
  {
    id: 1,
    name: 'Sharma General Store',
    shortName: 'SGS-001',
    branches: ['Delhi'],
    totalSales: 85000,
    totalQuantity: 2500,
    targetSales: 90000,
    targetQuantity: 2700,
    completionPercentage: 94.4,
    lastOrderDate: '2025-07-11'
  },
  {
    id: 2,
    name: 'City Mart Mumbai',
    shortName: 'CM-MUM',
    branches: ['Mumbai', 'Thane'],
    totalSales: 75000,
    totalQuantity: 2200,
    targetSales: 80000,
    targetQuantity: 2400,
    completionPercentage: 93.8,
    lastOrderDate: '2025-07-10'
  },
  {
    id: 3,
    name: 'Rajesh Stores',
    shortName: 'RS-CHN',
    branches: ['Chennai'],
    totalSales: 65000,
    totalQuantity: 1900,
    targetSales: 70000,
    targetQuantity: 2100,
    completionPercentage: 92.9,
    lastOrderDate: '2025-07-09'
  }
];

// Mock data for Salespersons
const salespersonsData = [
  {
    id: 1,
    name: 'John Smith',
    region: 'North',
    branch: 'Delhi',
    dailySales: [
      { date: '2025-07-01', sales: 12000, quantity: 45 },
      { date: '2025-07-02', sales: 15000, quantity: 52 },
      { date: '2025-07-03', sales: 11000, quantity: 38 },
      { date: '2025-07-04', sales: 18000, quantity: 65 },
      { date: '2025-07-05', sales: 16000, quantity: 58 },
      { date: '2025-07-06', sales: 14000, quantity: 48 },
      { date: '2025-07-07', sales: 17000, quantity: 62 }
    ],
    monthlySales: 85000,
    monthlyQuantity: 4250,
    monthlyTarget: 90000,
    monthlyTargetQuantity: 4500,
    completionPercentage: 94.4,
    daysCompleted: 15,
    totalDaysInMonth: 30
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    region: 'South',
    branch: 'Bangalore',
    dailySales: [
      { date: '2025-07-01', sales: 11000, quantity: 42 },
      { date: '2025-07-02', sales: 13000, quantity: 48 },
      { date: '2025-07-03', sales: 10000, quantity: 35 },
      { date: '2025-07-04', sales: 16000, quantity: 58 },
      { date: '2025-07-05', sales: 14000, quantity: 51 },
      { date: '2025-07-06', sales: 12000, quantity: 44 },
      { date: '2025-07-07', sales: 15000, quantity: 55 }
    ],
    monthlySales: 78000,
    monthlyQuantity: 3900,
    monthlyTarget: 85000,
    monthlyTargetQuantity: 4250,
    completionPercentage: 91.8,
    daysCompleted: 15,
    totalDaysInMonth: 30
  }
];

const modernTradeChart = [
  { month: 'Jan', sales: 1200000, target: 1150000 },
  { month: 'Feb', sales: 1350000, target: 1300000 },
  { month: 'Mar', sales: 1480000, target: 1450000 },
  { month: 'Apr', sales: 1620000, target: 1580000 },
  { month: 'May', sales: 1750000, target: 1700000 },
  { month: 'Jun', sales: 1890000, target: 1850000 }
];

const traditionalTradeChart = [
  { month: 'Jan', sales: 680000, target: 700000 },
  { month: 'Feb', sales: 720000, target: 750000 },
  { month: 'Mar', sales: 790000, target: 800000 },
  { month: 'Apr', sales: 840000, target: 850000 },
  { month: 'May', sales: 880000, target: 900000 },
  { month: 'Jun', sales: 920000, target: 950000 }
];

export default function TradeAnalysis() {
  const [selectedCustomer, setSelectedCustomer] = useState('all');
  const [selectedSalesperson, setSelectedSalesperson] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('all');

  const filteredModernCustomers = modernTradeCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.shortName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTraditionalCustomers = traditionalTradeCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.shortName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Trade Analysis</h1>
          <p className="text-muted-foreground">Modern Trade, Traditional Trade & Salesperson Performance</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Analysis
          </Button>
        </div>
      </div>

      {/* Trade Analysis Tabs */}
      <Tabs defaultValue="modern" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="modern">Modern Trade</TabsTrigger>
          <TabsTrigger value="traditional">Traditional Trade</TabsTrigger>
          <TabsTrigger value="salesperson">Salesperson</TabsTrigger>
        </TabsList>

        {/* Modern Trade Tab */}
        <TabsContent value="modern" className="space-y-6">
          {/* Modern Trade Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Modern Trade Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium">Search Customer</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name or short name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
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
                  <label className="text-sm font-medium">Customer</label>
                  <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Customers</SelectItem>
                      {modernTradeCustomers.map(customer => (
                        <SelectItem key={customer.id} value={customer.shortName}>
                          {customer.shortName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Modern Trade Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Modern Trade Performance</CardTitle>
              <CardDescription>Sales vs Target comparison</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={modernTradeChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, '']} />
                  <Legend />
                  <Bar dataKey="target" fill="#E0E7FF" name="Target" />
                  <Bar dataKey="sales" fill="#0088FE" name="Actual Sales" />
                  <Line type="monotone" dataKey="sales" stroke="#FF8042" strokeWidth={2} name="Sales Trend" />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Modern Trade Customers Table */}
          <Card>
            <CardHeader>
              <CardTitle>Modern Trade Customers</CardTitle>
              <CardDescription>Detailed customer performance and targets</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Branches</TableHead>
                    <TableHead>Sales</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Target Achievement</TableHead>
                    <TableHead>Last Order</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredModernCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{customer.name}</div>
                          <div className="text-sm text-muted-foreground">{customer.shortName}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {customer.branches.map(branch => (
                            <Badge key={branch} variant="outline">{branch}</Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">₹{customer.totalSales.toLocaleString()}</div>
                          <div className="text-sm text-muted-foreground">Target: ₹{customer.targetSales.toLocaleString()}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{customer.totalQuantity.toLocaleString()}</div>
                          <div className="text-sm text-muted-foreground">Target: {customer.targetQuantity.toLocaleString()}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={customer.completionPercentage >= 95 ? "default" : customer.completionPercentage >= 85 ? "secondary" : "destructive"}>
                          {customer.completionPercentage}%
                        </Badge>
                      </TableCell>
                      <TableCell>{customer.lastOrderDate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Traditional Trade Tab */}
        <TabsContent value="traditional" className="space-y-6">
          {/* Traditional Trade Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Traditional Trade Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium">Search Customer</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name or short name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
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
                  <label className="text-sm font-medium">Customer</label>
                  <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Customers</SelectItem>
                      {traditionalTradeCustomers.map(customer => (
                        <SelectItem key={customer.id} value={customer.shortName}>
                          {customer.shortName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Traditional Trade Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Traditional Trade Performance</CardTitle>
              <CardDescription>Sales vs Target comparison</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={traditionalTradeChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, '']} />
                  <Legend />
                  <Bar dataKey="target" fill="#F3E8FF" name="Target" />
                  <Bar dataKey="sales" fill="#8B5CF6" name="Actual Sales" />
                  <Line type="monotone" dataKey="sales" stroke="#F59E0B" strokeWidth={2} name="Sales Trend" />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Traditional Trade Customers Table */}
          <Card>
            <CardHeader>
              <CardTitle>Traditional Trade Customers</CardTitle>
              <CardDescription>Detailed customer performance and targets</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Branches</TableHead>
                    <TableHead>Sales</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Target Achievement</TableHead>
                    <TableHead>Last Order</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTraditionalCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{customer.name}</div>
                          <div className="text-sm text-muted-foreground">{customer.shortName}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {customer.branches.map(branch => (
                            <Badge key={branch} variant="outline">{branch}</Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">₹{customer.totalSales.toLocaleString()}</div>
                          <div className="text-sm text-muted-foreground">Target: ₹{customer.targetSales.toLocaleString()}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{customer.totalQuantity.toLocaleString()}</div>
                          <div className="text-sm text-muted-foreground">Target: {customer.targetQuantity.toLocaleString()}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={customer.completionPercentage >= 95 ? "default" : customer.completionPercentage >= 85 ? "secondary" : "destructive"}>
                          {customer.completionPercentage}%
                        </Badge>
                      </TableCell>
                      <TableCell>{customer.lastOrderDate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Salesperson Tab */}
        <TabsContent value="salesperson" className="space-y-6">
          {/* Salesperson Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Salesperson Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Salesperson</label>
                  <Select value={selectedSalesperson} onValueChange={setSelectedSalesperson}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Salespersons</SelectItem>
                      {salespersonsData.map(person => (
                        <SelectItem key={person.id} value={person.name}>
                          {person.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Region</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Regions" />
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
              </div>
            </CardContent>
          </Card>

          {/* Salesperson Performance */}
          {salespersonsData.map((person) => (
            <Card key={person.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  {person.name} - Performance Dashboard
                </CardTitle>
                <CardDescription>{person.region} Region - {person.branch} Branch</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Salesperson Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-sm font-medium text-muted-foreground">Monthly Sales</div>
                      <div className="text-2xl font-bold">₹{person.monthlySales.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Target: ₹{person.monthlyTarget.toLocaleString()}</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="text-sm font-medium text-muted-foreground">Monthly Quantity</div>
                      <div className="text-2xl font-bold">{person.monthlyQuantity.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Target: {person.monthlyTargetQuantity.toLocaleString()}</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="text-sm font-medium text-muted-foreground">Target Achievement</div>
                      <div className="text-2xl font-bold text-green-600">{person.completionPercentage}%</div>
                      <div className="text-sm text-muted-foreground">Monthly Target</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="text-sm font-medium text-muted-foreground">Days Progress</div>
                      <div className="text-2xl font-bold">{person.daysCompleted}/{person.totalDaysInMonth}</div>
                      <div className="text-sm text-muted-foreground">{Math.round((person.daysCompleted / person.totalDaysInMonth) * 100)}% Month Complete</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Daily Sales Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Daily Sales Performance</CardTitle>
                    <CardDescription>Last 7 days sales trend</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <ComposedChart data={person.dailySales}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Legend />
                        <Bar yAxisId="left" dataKey="sales" fill="#0088FE" name="Sales (₹)" />
                        <Line yAxisId="right" type="monotone" dataKey="quantity" stroke="#FF8042" strokeWidth={2} name="Quantity" />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
