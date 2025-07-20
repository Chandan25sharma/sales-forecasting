'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  ComposedChart,
  Area,
  AreaChart
} from 'recharts';
import {
  TrendingUp,
  Calendar,
  Target,
  BarChart3,
  Zap,
  AlertCircle,
  CheckCircle,
  Download,
  Image,
  FileSpreadsheet,
  Play,
  Brain,
  Cpu,
  Activity
} from 'lucide-react';

// Mock forecasting data
const productForecastData = [
  { month: 'Jul 2025', actual: 45000, forecast: 47000, prophet: 46500, xgboost: 47200, randomforest: 46800, upper: 52000, lower: 42000 },
  { month: 'Aug 2025', actual: null, forecast: 49000, prophet: 48700, xgboost: 49300, randomforest: 49100, upper: 55000, lower: 44000 },
  { month: 'Sep 2025', actual: null, forecast: 51000, prophet: 50800, xgboost: 51200, randomforest: 51000, upper: 58000, lower: 45000 },
  { month: 'Oct 2025', actual: null, forecast: 53000, prophet: 52900, xgboost: 53100, randomforest: 52800, upper: 61000, lower: 47000 },
  { month: 'Nov 2025', actual: null, forecast: 55000, prophet: 55200, xgboost: 54800, randomforest: 55100, upper: 63000, lower: 49000 },
  { month: 'Dec 2025', actual: null, forecast: 58000, prophet: 58300, xgboost: 57700, randomforest: 58000, upper: 67000, lower: 52000 }
];

const branchForecastData = [
  { branch: 'Mumbai', current: 320000, forecast_3m: 350000, forecast_6m: 380000, growth_rate: 9.5, prophet_accuracy: 94.2 },
  { branch: 'Delhi', current: 280000, forecast_3m: 295000, forecast_6m: 315000, growth_rate: 6.2, prophet_accuracy: 91.8 },
  { branch: 'Bangalore', current: 250000, forecast_3m: 275000, forecast_6m: 305000, growth_rate: 10.0, prophet_accuracy: 93.5 },
  { branch: 'Chennai', current: 200000, forecast_3m: 210000, forecast_6m: 225000, growth_rate: 5.8, prophet_accuracy: 89.2 },
  { branch: 'Kolkata', current: 180000, forecast_3m: 185000, forecast_6m: 195000, growth_rate: 2.8, prophet_accuracy: 87.6 },
  { branch: 'Pune', current: 160000, forecast_3m: 172000, forecast_6m: 188000, growth_rate: 7.5, prophet_accuracy: 90.1 }
];

const combinedForecastData = [
  { month: 'Jan', historical: 1200000, forecast: null, prophet: null, xgboost: null, randomforest: null },
  { month: 'Feb', historical: 1350000, forecast: null, prophet: null, xgboost: null, randomforest: null },
  { month: 'Mar', historical: 1480000, forecast: null, prophet: null, xgboost: null, randomforest: null },
  { month: 'Apr', historical: 1620000, forecast: null, prophet: null, xgboost: null, randomforest: null },
  { month: 'May', historical: 1750000, forecast: null, prophet: null, xgboost: null, randomforest: null },
  { month: 'Jun', historical: 1890000, forecast: null, prophet: null, xgboost: null, randomforest: null },
  { month: 'Jul', historical: null, forecast: 1950000, prophet: 1940000, xgboost: 1960000, randomforest: 1945000 },
  { month: 'Aug', historical: null, forecast: 2020000, prophet: 2010000, xgboost: 2030000, randomforest: 2015000 },
  { month: 'Sep', historical: null, forecast: 2150000, prophet: 2140000, xgboost: 2160000, randomforest: 2145000 },
  { month: 'Oct', historical: null, forecast: 2280000, prophet: 2270000, xgboost: 2290000, randomforest: 2275000 },
  { month: 'Nov', historical: null, forecast: 2380000, prophet: 2370000, xgboost: 2390000, randomforest: 2375000 },
  { month: 'Dec', historical: null, forecast: 2550000, prophet: 2540000, xgboost: 2560000, randomforest: 2545000 }
];

const mlModelsPerformance = [
  { model: 'Prophet', accuracy: 94.2, mape: 5.8, rmse: 12500, description: 'Time series forecasting with seasonality' },
  { model: 'XGBoost', accuracy: 92.8, mape: 7.2, rmse: 15200, description: 'Gradient boosting for complex patterns' },
  { model: 'Random Forest', accuracy: 91.5, mape: 8.5, rmse: 17800, description: 'Ensemble method for stability' },
  { model: 'Combined Ensemble', accuracy: 95.7, mape: 4.3, rmse: 10200, description: 'Weighted average of all models' }
];

const forecastMetrics = {
  totalForecast: 2550000,
  expectedGrowth: 8.5,
  confidenceLevel: 95.7,
  modelsUsed: 4
};

export default function Forecasting() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>(['all']);
  const [selectedBranches, setSelectedBranches] = useState<string[]>(['all']);
  const [forecastPeriod, setForecastPeriod] = useState('3months');
  const [forecastType, setForecastType] = useState('combined');
  const [selectedModels, setSelectedModels] = useState<string[]>(['combined']);
  const [isLoading, setIsLoading] = useState(false);

  const applyFilters = async () => {
    setIsLoading(true);
    // Simulate API call to regenerate forecasts
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
  };

  const exportChart = (format: 'jpg' | 'png') => {
    // Simulate chart export functionality
    console.log(`Exporting chart as ${format.toUpperCase()}...`);
  };

  const exportData = (format: 'excel' | 'pdf') => {
    // Simulate data export functionality
    console.log(`Exporting detailed forecast data as ${format.toUpperCase()}...`);
  };

  const toggleProductSelection = (product: string) => {
    if (product === 'all') {
      setSelectedProducts(['all']);
    } else {
      const newSelection = selectedProducts.filter(p => p !== 'all');
      if (newSelection.includes(product)) {
        const filtered = newSelection.filter(p => p !== product);
        setSelectedProducts(filtered.length === 0 ? ['all'] : filtered);
      } else {
        setSelectedProducts([...newSelection, product]);
      }
    }
  };

  const toggleBranchSelection = (branch: string) => {
    if (branch === 'all') {
      setSelectedBranches(['all']);
    } else {
      const newSelection = selectedBranches.filter(b => b !== 'all');
      if (newSelection.includes(branch)) {
        const filtered = newSelection.filter(b => b !== branch);
        setSelectedBranches(filtered.length === 0 ? ['all'] : filtered);
      } else {
        setSelectedBranches([...newSelection, branch]);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sales Forecasting</h1>
          <p className="text-muted-foreground">AI-powered predictive analytics using multiple ML models</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => exportChart('jpg')}>
            <Image className="h-4 w-4 mr-2" />
            Export Chart
          </Button>
          <Button variant="outline" size="sm" onClick={() => exportData('excel')}>
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* ML Models Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Machine Learning Models Performance
          </CardTitle>
          <CardDescription>Advanced forecasting using Prophet, XGBoost, Random Forest & Ensemble methods</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mlModelsPerformance.map((model) => (
              <Card key={model.model}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {model.model === 'Prophet' && <Activity className="h-4 w-4 text-blue-600" />}
                    {model.model === 'XGBoost' && <Zap className="h-4 w-4 text-green-600" />}
                    {model.model === 'Random Forest' && <BarChart3 className="h-4 w-4 text-purple-600" />}
                    {model.model === 'Combined Ensemble' && <Brain className="h-4 w-4 text-orange-600" />}
                    <div className="font-medium">{model.model}</div>
                  </div>
                  <div className="text-2xl font-bold text-green-600">{model.accuracy}%</div>
                  <div className="text-sm text-muted-foreground mb-2">Accuracy</div>
                  <div className="text-xs text-muted-foreground">{model.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Forecast Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Forecast Parameters</CardTitle>
          <CardDescription>Configure your forecasting analysis with multiple selections</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Multiple Product Selection */}
            <div>
              <label className="text-sm font-medium mb-2 block">Products (Multiple Selection)</label>
              <div className="space-y-2 max-h-40 overflow-y-auto border rounded-lg p-3">
                {['all', 'product-a', 'product-b', 'product-c', 'product-d', 'product-e'].map((product) => (
                  <div key={product} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={product}
                      checked={selectedProducts.includes(product)}
                      onChange={() => toggleProductSelection(product)}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor={product} className="text-sm capitalize">
                      {product === 'all' ? 'All Products' : product.replace('-', ' ')}
                    </label>
                  </div>
                ))}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                Selected: {selectedProducts.length === 1 && selectedProducts[0] === 'all' ? 'All Products' : `${selectedProducts.filter(p => p !== 'all').length} products`}
              </div>
            </div>

            {/* Multiple Branch Selection */}
            <div>
              <label className="text-sm font-medium mb-2 block">Branches (Multiple Selection)</label>
              <div className="space-y-2 max-h-40 overflow-y-auto border rounded-lg p-3">
                {['all', 'mumbai', 'delhi', 'bangalore', 'chennai', 'kolkata', 'pune'].map((branch) => (
                  <div key={branch} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={branch}
                      checked={selectedBranches.includes(branch)}
                      onChange={() => toggleBranchSelection(branch)}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor={branch} className="text-sm capitalize">
                      {branch === 'all' ? 'All Branches' : branch}
                    </label>
                  </div>
                ))}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                Selected: {selectedBranches.length === 1 && selectedBranches[0] === 'all' ? 'All Branches' : `${selectedBranches.filter(b => b !== 'all').length} branches`}
              </div>
            </div>

            {/* Other Parameters */}
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Forecast Period</label>
                <Select value={forecastPeriod} onValueChange={setForecastPeriod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1month">1 Month</SelectItem>
                    <SelectItem value="3months">3 Months</SelectItem>
                    <SelectItem value="6months">6 Months</SelectItem>
                    <SelectItem value="1year">1 Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium">ML Models</label>
                <Select value={selectedModels[0]} onValueChange={(value) => setSelectedModels([value])}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="combined">Combined Ensemble</SelectItem>
                    <SelectItem value="prophet">Prophet Only</SelectItem>
                    <SelectItem value="xgboost">XGBoost Only</SelectItem>
                    <SelectItem value="randomforest">Random Forest Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={applyFilters}
                className="w-full"
                disabled={isLoading}
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Cpu className="h-4 w-4 mr-2 animate-spin" />
                    Generating Forecasts...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Apply Filters & Generate
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Forecast Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Forecast</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{forecastMetrics.totalForecast.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Next 6 months projection</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expected Growth</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+{forecastMetrics.expectedGrowth}%</div>
            <p className="text-xs text-muted-foreground">Compared to current period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Model Confidence</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{forecastMetrics.confidenceLevel}%</div>
            <p className="text-xs text-muted-foreground">Ensemble accuracy</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Models</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{forecastMetrics.modelsUsed}</div>
            <p className="text-xs text-muted-foreground">ML algorithms running</p>
          </CardContent>
        </Card>
      </div>

      {/* Forecasting Tabs */}
      <Tabs defaultValue="combined" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="combined">Combined Forecast</TabsTrigger>
          <TabsTrigger value="product">Product Analysis</TabsTrigger>
          <TabsTrigger value="branch">Branch Analysis</TabsTrigger>
        </TabsList>

        {/* Combined Forecast */}
        <TabsContent value="combined" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Multi-Model Ensemble Forecast</h3>
              <p className="text-muted-foreground">Combined predictions from Prophet, XGBoost & Random Forest</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => exportChart('jpg')}>
                <Image className="h-4 w-4 mr-2" />
                Export JPG
              </Button>
              <Button variant="outline" size="sm" onClick={() => exportData('pdf')}>
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Overall Sales Forecast - ML Ensemble</CardTitle>
              <CardDescription>Historical data vs multi-model forecasted sales</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={combinedForecastData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value?.toLocaleString()}`, '']} />
                  <Legend />
                  <Bar dataKey="historical" fill="#0088FE" name="Historical Sales" />
                  <Line type="monotone" dataKey="forecast" stroke="#FF8042" strokeWidth={3} name="Ensemble Forecast" strokeDasharray="5 5" />
                  <Line type="monotone" dataKey="prophet" stroke="#8884d8" strokeWidth={2} name="Prophet" strokeDasharray="2 2" />
                  <Line type="monotone" dataKey="xgboost" stroke="#82ca9d" strokeWidth={2} name="XGBoost" strokeDasharray="3 3" />
                  <Line type="monotone" dataKey="randomforest" stroke="#ffc658" strokeWidth={2} name="Random Forest" strokeDasharray="4 4" />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Model Comparison</CardTitle>
                <CardDescription>Performance metrics across ML models</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mlModelsPerformance.map((model) => (
                    <div key={model.model} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        {model.model === 'Prophet' && <Activity className="h-5 w-5 text-blue-600" />}
                        {model.model === 'XGBoost' && <Zap className="h-5 w-5 text-green-600" />}
                        {model.model === 'Random Forest' && <BarChart3 className="h-5 w-5 text-purple-600" />}
                        {model.model === 'Combined Ensemble' && <Brain className="h-5 w-5 text-orange-600" />}
                        <div>
                          <div className="font-medium">{model.model}</div>
                          <div className="text-sm text-muted-foreground">MAPE: {model.mape}%</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-600">{model.accuracy}%</div>
                        <div className="text-sm text-muted-foreground">Accuracy</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Forecast Alerts</CardTitle>
                <CardDescription>AI-generated insights and recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-green-50 border border-green-200">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-green-800">High Confidence Forecast</div>
                      <div className="text-sm text-green-700">Ensemble model shows 95.7% accuracy with strong trend signals</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 border border-blue-200">
                    <Brain className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-blue-800">Seasonal Pattern Detected</div>
                      <div className="text-sm text-blue-700">Prophet model identifies recurring seasonal trends in Q4</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 rounded-lg bg-purple-50 border border-purple-200">
                    <Zap className="h-5 w-5 text-purple-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-purple-800">Growth Acceleration</div>
                      <div className="text-sm text-purple-700">XGBoost predicts 8.5% growth acceleration in next quarter</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Product Analysis */}
        <TabsContent value="product" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Product-wise ML Forecasting</h3>
              <p className="text-muted-foreground">Individual product forecasts with confidence intervals</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => exportChart('png')}>
                <Image className="h-4 w-4 mr-2" />
                Export PNG
              </Button>
              <Button variant="outline" size="sm" onClick={() => exportData('excel')}>
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Product-wise Forecast with ML Models</CardTitle>
              <CardDescription>Detailed forecasting with Prophet, XGBoost & Random Forest confidence intervals</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={productForecastData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value?.toLocaleString()}`, '']} />
                  <Legend />
                  <Area dataKey="upper" stackId="1" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.3} name="Upper Confidence" />
                  <Area dataKey="lower" stackId="1" stroke="#82ca9d" fill="#ffffff" fillOpacity={1} name="Lower Confidence" />
                  <Line type="monotone" dataKey="actual" stroke="#8884d8" strokeWidth={3} name="Actual Sales" />
                  <Line type="monotone" dataKey="forecast" stroke="#FF8042" strokeWidth={3} strokeDasharray="5 5" name="Ensemble Forecast" />
                  <Line type="monotone" dataKey="prophet" stroke="#0088FE" strokeWidth={2} strokeDasharray="2 2" name="Prophet" />
                  <Line type="monotone" dataKey="xgboost" stroke="#00C49F" strokeWidth={2} strokeDasharray="3 3" name="XGBoost" />
                  <Line type="monotone" dataKey="randomforest" stroke="#FFBB28" strokeWidth={2} strokeDasharray="4 4" name="Random Forest" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Branch Analysis */}
        <TabsContent value="branch" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Branch-wise ML Forecasting</h3>
              <p className="text-muted-foreground">Growth projections and model accuracy by branch</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => exportChart('jpg')}>
                <Image className="h-4 w-4 mr-2" />
                Export Chart
              </Button>
              <Button variant="outline" size="sm" onClick={() => exportData('pdf')}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Branch-wise Forecast Comparison</CardTitle>
              <CardDescription>Growth projections and ML model performance analysis by branch</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={branchForecastData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="branch" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, '']} />
                  <Legend />
                  <Bar dataKey="current" fill="#0088FE" name="Current Sales" />
                  <Bar dataKey="forecast_3m" fill="#00C49F" name="3-Month Forecast" />
                  <Bar dataKey="forecast_6m" fill="#FFBB28" name="6-Month Forecast" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Branch ML Model Performance</CardTitle>
              <CardDescription>Prophet model accuracy and growth predictions by branch</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {branchForecastData.map((branch) => (
                  <div key={branch.branch} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center gap-4">
                      <div>
                        <div className="font-medium">{branch.branch}</div>
                        <div className="text-sm text-muted-foreground">
                          Current: ₹{branch.current.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">+{branch.growth_rate}%</div>
                      <div className="text-sm text-muted-foreground">6-month growth</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-blue-600">{branch.prophet_accuracy}%</div>
                      <div className="text-sm text-muted-foreground">Prophet accuracy</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
