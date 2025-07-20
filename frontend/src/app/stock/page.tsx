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
  AreaChart,
  Area
} from 'recharts';
import {
  Package,
  AlertTriangle,
  CheckCircle,
  TrendingDown,
  TrendingUp,
  Zap,
  RefreshCw,
  Bell,
  ShoppingCart,
  Calendar,
  Filter
} from 'lucide-react';

// Mock stock data
const stockOverview = {
  totalProducts: 1250,
  lowStockItems: 45,
  outOfStockItems: 12,
  overstockItems: 23,
  totalValue: 12500000,
  avgTurnover: 8.5
};

const currentStockData = [
  {
    id: 1,
    product: 'Product A',
    sku: 'SKU001',
    branch: 'Mumbai',
    current_stock: 150,
    minimum_stock: 100,
    maximum_stock: 500,
    unit_cost: 250,
    total_value: 37500,
    last_restocked: '2025-07-01',
    turnover_rate: 12.5,
    status: 'normal'
  },
  {
    id: 2,
    product: 'Product B',
    sku: 'SKU002',
    branch: 'Delhi',
    current_stock: 45,
    minimum_stock: 75,
    maximum_stock: 300,
    unit_cost: 180,
    total_value: 8100,
    last_restocked: '2025-06-28',
    turnover_rate: 15.2,
    status: 'low'
  },
  {
    id: 3,
    product: 'Product C',
    sku: 'SKU003',
    branch: 'Bangalore',
    current_stock: 0,
    minimum_stock: 50,
    maximum_stock: 200,
    unit_cost: 320,
    total_value: 0,
    last_restocked: '2025-06-25',
    turnover_rate: 18.7,
    status: 'out_of_stock'
  },
  {
    id: 4,
    product: 'Product D',
    sku: 'SKU004',
    branch: 'Chennai',
    current_stock: 480,
    minimum_stock: 100,
    maximum_stock: 400,
    unit_cost: 150,
    total_value: 72000,
    last_restocked: '2025-07-10',
    turnover_rate: 5.8,
    status: 'overstock'
  },
  {
    id: 5,
    product: 'Product E',
    sku: 'SKU005',
    branch: 'Kolkata',
    current_stock: 220,
    minimum_stock: 80,
    maximum_stock: 350,
    unit_cost: 200,
    total_value: 44000,
    last_restocked: '2025-07-05',
    turnover_rate: 9.2,
    status: 'normal'
  }
];

const stockMovementData = [
  { month: 'Jan', inbound: 15000, outbound: 12500, net: 2500 },
  { month: 'Feb', inbound: 18000, outbound: 14200, net: 3800 },
  { month: 'Mar', inbound: 16500, outbound: 15800, net: 700 },
  { month: 'Apr', inbound: 20000, outbound: 17200, net: 2800 },
  { month: 'May', inbound: 19500, outbound: 16800, net: 2700 },
  { month: 'Jun', inbound: 21000, outbound: 18500, net: 2500 }
];

const stockTurnoverData = [
  { product: 'Product A', turnover: 12.5, category: 'Fast Moving' },
  { product: 'Product B', turnover: 15.2, category: 'Fast Moving' },
  { product: 'Product C', turnover: 18.7, category: 'Fast Moving' },
  { product: 'Product D', turnover: 5.8, category: 'Slow Moving' },
  { product: 'Product E', turnover: 9.2, category: 'Medium Moving' },
  { product: 'Product F', turnover: 3.2, category: 'Slow Moving' }
];

const stockDistributionData = [
  { name: 'Normal Stock', value: 75, color: '#0088FE' },
  { name: 'Low Stock', value: 15, color: '#FFBB28' },
  { name: 'Out of Stock', value: 5, color: '#FF8042' },
  { name: 'Overstock', value: 5, color: '#00C49F' }
];

const reorderRecommendations = [
  {
    product: 'Product B',
    branch: 'Delhi',
    current_stock: 45,
    recommended_order: 180,
    urgency: 'high',
    estimated_stockout: '3 days',
    supplier: 'Supplier A',
    lead_time: '5-7 days'
  },
  {
    product: 'Product C',
    branch: 'Bangalore',
    current_stock: 0,
    recommended_order: 150,
    urgency: 'critical',
    estimated_stockout: 'Now',
    supplier: 'Supplier B',
    lead_time: '3-5 days'
  },
  {
    product: 'Product F',
    branch: 'Pune',
    current_stock: 25,
    recommended_order: 120,
    urgency: 'medium',
    estimated_stockout: '7 days',
    supplier: 'Supplier C',
    lead_time: '7-10 days'
  }
];

const stockAlerts = [
  { type: 'critical', message: 'Product C is out of stock in Bangalore branch', time: '2 hours ago' },
  { type: 'warning', message: 'Product B stock below minimum level in Delhi', time: '4 hours ago' },
  { type: 'info', message: 'Product D showing overstock in Chennai branch', time: '6 hours ago' },
  { type: 'success', message: 'Product A restocked successfully in Mumbai', time: '1 day ago' }
];

export default function StockAnalysis() {
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'low': return 'destructive';
      case 'out_of_stock': return 'destructive';
      case 'overstock': return 'secondary';
      default: return 'default';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'low': return 'Low Stock';
      case 'out_of_stock': return 'Out of Stock';
      case 'overstock': return 'Overstock';
      default: return 'Normal';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Stock Analysis</h1>
          <p className="text-muted-foreground">Inventory management and stock optimization</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            View Alerts
          </Button>
          <Button size="sm">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Create Purchase Order
          </Button>
        </div>
      </div>

      {/* Stock Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stockOverview.totalProducts.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all branches</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stockOverview.lowStockItems}</div>
            <p className="text-xs text-muted-foreground">Need reorder</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stockOverview.outOfStockItems}</div>
            <p className="text-xs text-muted-foreground">Urgent action required</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overstock</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stockOverview.overstockItems}</div>
            <p className="text-xs text-muted-foreground">Consider promotion</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(stockOverview.totalValue / 1000000).toFixed(1)}M</div>
            <p className="text-xs text-muted-foreground">Inventory value</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Turnover</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stockOverview.avgTurnover}x</div>
            <p className="text-xs text-muted-foreground">Per year</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Stock Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
              <label className="text-sm font-medium">Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="category1">Category 1</SelectItem>
                  <SelectItem value="category2">Category 2</SelectItem>
                  <SelectItem value="category3">Category 3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Stock Status</label>
              <Select value={stockFilter} onValueChange={setStockFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="low">Low Stock</SelectItem>
                  <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                  <SelectItem value="overstock">Overstock</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Sort By</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Product Name</SelectItem>
                  <SelectItem value="stock">Stock Level</SelectItem>
                  <SelectItem value="value">Value</SelectItem>
                  <SelectItem value="turnover">Turnover Rate</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stock Analysis Tabs */}
      <Tabs defaultValue="current" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="current">Current Stock</TabsTrigger>
          <TabsTrigger value="movement">Stock Movement</TabsTrigger>
          <TabsTrigger value="alerts">Alerts & Reorders</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Current Stock */}
        <TabsContent value="current" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Current Stock Levels</CardTitle>
                  <CardDescription>Real-time inventory status across all locations</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Branch</TableHead>
                        <TableHead>Current</TableHead>
                        <TableHead>Min/Max</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Turnover</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {currentStockData.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{item.product}</div>
                              <div className="text-sm text-muted-foreground">{item.sku}</div>
                            </div>
                          </TableCell>
                          <TableCell>{item.branch}</TableCell>
                          <TableCell className="font-medium">{item.current_stock}</TableCell>
                          <TableCell className="text-sm">
                            {item.minimum_stock} / {item.maximum_stock}
                          </TableCell>
                          <TableCell>₹{item.total_value.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge variant={getStatusColor(item.status)}>
                              {getStatusLabel(item.status)}
                            </Badge>
                          </TableCell>
                          <TableCell>{item.turnover_rate}x</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Stock Distribution</CardTitle>
                  <CardDescription>Current stock status breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={stockDistributionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {stockDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Stock Movement */}
        <TabsContent value="movement" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Stock Movement Trends</CardTitle>
              <CardDescription>Inbound vs outbound stock movement over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={stockMovementData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="inbound" stackId="1" stroke="#0088FE" fill="#0088FE" fillOpacity={0.6} name="Inbound" />
                  <Area type="monotone" dataKey="outbound" stackId="2" stroke="#FF8042" fill="#FF8042" fillOpacity={0.6} name="Outbound" />
                  <Line type="monotone" dataKey="net" stroke="#00C49F" strokeWidth={3} name="Net Movement" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Stock Turnover Analysis</CardTitle>
              <CardDescription>Product turnover rates and movement categories</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stockTurnoverData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="product" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value}x`, 'Turnover Rate']} />
                  <Bar dataKey="turnover" fill="#0088FE" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Alerts & Reorders */}
        <TabsContent value="alerts" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Reorder Recommendations</CardTitle>
                <CardDescription>Automated purchase order suggestions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reorderRecommendations.map((item, index) => (
                    <div key={index} className="p-4 rounded-lg border space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">{item.product}</div>
                        <Badge variant={getUrgencyColor(item.urgency)}>
                          {item.urgency.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Branch: {item.branch} | Current: {item.current_stock} units
                      </div>
                      <div className="text-sm">
                        <strong>Recommended Order:</strong> {item.recommended_order} units
                      </div>
                      <div className="text-sm">
                        <strong>Stockout Estimate:</strong> {item.estimated_stockout}
                      </div>
                      <div className="text-sm">
                        <strong>Supplier:</strong> {item.supplier} | Lead Time: {item.lead_time}
                      </div>
                      <Button size="sm" className="w-full mt-2">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Create Purchase Order
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Stock Alerts</CardTitle>
                <CardDescription>Recent notifications and warnings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stockAlerts.map((alert, index) => (
                    <div key={index} className={`p-4 rounded-lg border-l-4 ${
                      alert.type === 'critical' ? 'border-red-500 bg-red-50' :
                      alert.type === 'warning' ? 'border-yellow-500 bg-yellow-50' :
                      alert.type === 'info' ? 'border-blue-500 bg-blue-50' :
                      'border-green-500 bg-green-50'
                    }`}>
                      <div className="flex items-start gap-3">
                        {alert.type === 'critical' && <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />}
                        {alert.type === 'warning' && <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />}
                        {alert.type === 'info' && <Package className="h-5 w-5 text-blue-600 mt-0.5" />}
                        {alert.type === 'success' && <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />}
                        <div className="flex-1">
                          <div className="font-medium">{alert.message}</div>
                          <div className="text-sm text-muted-foreground">{alert.time}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Stock Value Trends</CardTitle>
                <CardDescription>Inventory value changes over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={stockMovementData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="inbound" stroke="#0088FE" strokeWidth={2} name="Inventory Value" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>ABC Analysis</CardTitle>
                <CardDescription>Product classification by value and volume</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-200">
                    <div>
                      <div className="font-medium text-green-800">Category A Products</div>
                      <div className="text-sm text-green-700">High value, high volume</div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">65%</div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                    <div>
                      <div className="font-medium text-yellow-800">Category B Products</div>
                      <div className="text-sm text-yellow-700">Medium value, medium volume</div>
                    </div>
                    <div className="text-2xl font-bold text-yellow-600">25%</div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-red-50 border border-red-200">
                    <div>
                      <div className="font-medium text-red-800">Category C Products</div>
                      <div className="text-sm text-red-700">Low value, low volume</div>
                    </div>
                    <div className="text-2xl font-bold text-red-600">10%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Stock Performance Summary</CardTitle>
              <CardDescription>Key performance indicators for inventory management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">95.2%</div>
                  <div className="text-sm text-muted-foreground">Stock Availability</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">8.5x</div>
                  <div className="text-sm text-muted-foreground">Average Turnover</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">₹12.5M</div>
                  <div className="text-sm text-muted-foreground">Total Inventory Value</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">45 days</div>
                  <div className="text-sm text-muted-foreground">Average Days on Hand</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
