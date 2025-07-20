'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
  ComposedChart
} from 'recharts';
import {
  DollarSign,
  ShoppingCart,
  Users,
  TrendingUp,
  Filter,
  Download,
  Award,
  Building,
  Package
} from 'lucide-react';

// Mock data for demonstration
const mockMetrics = {
  totalSales: 2450000,
  totalQuantity: 125000,
  totalTransactions: 15420,
  topSalesperson: 'John Smith',
  activeCustomers: 1825
};

const regionSalesData = [
  { region: 'North', sales: 450000, quantity: 22500, transactions: 3200 },
  { region: 'South', sales: 620000, quantity: 31000, transactions: 4100 },
  { region: 'East', sales: 380000, quantity: 19000, transactions: 2800 },
  { region: 'West', sales: 520000, quantity: 26000, transactions: 3600 },
  { region: 'Central', sales: 480000, quantity: 24000, transactions: 3400 }
];

const branchPerformanceData = [
  { branch: 'Mumbai', sales: 320000, quantity: 15000, rank: 1 },
  { branch: 'Delhi', sales: 280000, quantity: 12500, rank: 2 },
  { branch: 'Bangalore', sales: 250000, quantity: 11000, rank: 3 },
  { branch: 'Chennai', sales: 200000, quantity: 9500, rank: 4 },
  { branch: 'Kolkata', sales: 180000, quantity: 8200, rank: 5 },
  { branch: 'Pune', sales: 160000, quantity: 7800, rank: 6 }
];

const topSalespersons = [
  { name: 'John Smith', sales: 85000, quantity: 4250, region: 'North', rank: 1 },
  { name: 'Sarah Johnson', sales: 78000, quantity: 3900, region: 'South', rank: 2 },
  { name: 'Mike Chen', sales: 72000, quantity: 3600, region: 'East', rank: 3 },
  { name: 'Lisa Wilson', sales: 68000, quantity: 3400, region: 'West', rank: 4 },
  { name: 'David Brown', sales: 65000, quantity: 3250, region: 'Central', rank: 5 }
];

const topProducts = [
  { product: 'Product A', sales: 450000, quantity: 15000, margin: 23.5, rank: 1 },
  { product: 'Product B', sales: 380000, quantity: 12800, margin: 19.2, rank: 2 },
  { product: 'Product C', sales: 320000, quantity: 11200, margin: 21.8, rank: 3 },
  { product: 'Product D', sales: 285000, quantity: 9500, margin: 18.7, rank: 4 },
  { product: 'Product E', sales: 240000, quantity: 8600, margin: 22.1, rank: 5 }
];

const salesTrendData = [
  { month: 'Jan', sales: 180000, quantity: 8500 },
  { month: 'Feb', sales: 220000, quantity: 9800 },
  { month: 'Mar', sales: 280000, quantity: 12000 },
  { month: 'Apr', sales: 320000, quantity: 14500 },
  { month: 'May', sales: 380000, quantity: 16800 },
  { month: 'Jun', sales: 420000, quantity: 18200 }
];

export default function Dashboard() {
  const [dateRange, setDateRange] = useState('last30days');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sales Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive overview of your FMCG business performance</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                  <SelectItem value="central">Central</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{mockMetrics.totalSales.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Quantity</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMetrics.totalQuantity.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.7%</span> units sold
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMetrics.totalTransactions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.2%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Salesperson</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMetrics.topSalesperson}</div>
            <p className="text-xs text-muted-foreground">₹85,000 this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMetrics.activeCustomers}</div>
            <p className="text-xs text-muted-foreground">Total customers</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Region Sales Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Sales by Region</CardTitle>
            <CardDescription>Regional performance - Value & Quantity</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={regionSalesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="region" />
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

        {/* Sales Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Trend</CardTitle>
            <CardDescription>Monthly performance - Value & Quantity</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={salesTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Area yAxisId="left" type="monotone" dataKey="sales" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} name="Sales (₹)" />
                <Line yAxisId="right" type="monotone" dataKey="quantity" stroke="#82ca9d" strokeWidth={2} name="Quantity" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Performers Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Salespersons */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Top Salespersons
            </CardTitle>
            <CardDescription>Best performing sales team members</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topSalespersons.map((person) => (
                <div key={person.name} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                      {person.rank}
                    </div>
                    <div>
                      <div className="font-medium">{person.name}</div>
                      <div className="text-sm text-muted-foreground">{person.region}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">₹{person.sales.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">{person.quantity} units</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Branches */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Top Branches
            </CardTitle>
            <CardDescription>Best performing branch locations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {branchPerformanceData.slice(0, 5).map((branch) => (
                <div key={branch.branch} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-bold">
                      {branch.rank}
                    </div>
                    <div>
                      <div className="font-medium">{branch.branch}</div>
                      <div className="text-sm text-muted-foreground">Branch</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">₹{branch.sales.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">{branch.quantity} units</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Top Products
            </CardTitle>
            <CardDescription>Best selling products by revenue</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product) => (
                <div key={product.product} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-500 text-white text-xs font-bold">
                      {product.rank}
                    </div>
                    <div>
                      <div className="font-medium">{product.product}</div>
                      <div className="text-sm text-muted-foreground">{product.margin}% margin</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">₹{product.sales.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">{product.quantity} units</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
