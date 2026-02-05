import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { LineChart, Line, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, ShoppingBag, DollarSign } from 'lucide-react';

const salesTrend = [
  { month: 'Aug', sales: 42000, orders: 580 },
  { month: 'Sep', sales: 48000, orders: 620 },
  { month: 'Oct', sales: 53000, orders: 710 },
  { month: 'Nov', sales: 61000, orders: 820 },
  { month: 'Dec', sales: 78000, orders: 1050 },
  { month: 'Jan', sales: 72000, orders: 960 },
  { month: 'Feb', sales: 45000, orders: 610 },
];

const categoryDistribution = [
  { name: 'Womens Wear', value: 38, color: '#f43f5e' },
  { name: 'Mens Wear', value: 28, color: '#3b82f6' },
  { name: 'Footwear', value: 20, color: '#8b5cf6' },
  { name: 'Kids Wear', value: 10, color: '#10b981' },
  { name: 'Accessories', value: 4, color: '#f59e0b' },
];

const topProducts = [
  { name: 'Summer Dress', revenue: 45600, units: 234 },
  { name: 'Casual Shirt', revenue: 38200, units: 187 },
  { name: 'Running Shoes', revenue: 35400, units: 156 },
  { name: 'Denim Jacket', revenue: 32100, units: 98 },
  { name: 'Ethnic Kurta', revenue: 28900, units: 145 },
];

const trafficSources = [
  { source: 'Direct', visits: 3420 },
  { source: 'Social Media', visits: 2890 },
  { source: 'Search Engine', visits: 2340 },
  { source: 'Email', visits: 1560 },
  { source: 'Referral', visits: 980 },
];

export function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Analytics</h1>
        <p className="text-gray-500">Detailed insights and performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Avg. Order Value</CardTitle>
            <DollarSign className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">₹3,784</div>
            <p className="text-xs text-gray-500 mt-1">
              <span className="text-green-600">+15.2%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">3.24%</div>
            <p className="text-xs text-gray-500 mt-1">
              <span className="text-green-600">+0.8%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Visitors</CardTitle>
            <Users className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">11,190</div>
            <p className="text-xs text-gray-500 mt-1">
              <span className="text-green-600">+22.5%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Return Rate</CardTitle>
            <ShoppingBag className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">2.8%</div>
            <p className="text-xs text-gray-500 mt-1">
              <span className="text-red-600">+0.3%</span> from last period
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Sales & Orders Trend</CardTitle>
            <p className="text-sm text-gray-500">Monthly performance overview</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="sales" stroke="#f43f5e" strokeWidth={2} name="Sales (₹)" />
                <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} name="Orders" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category Distribution</CardTitle>
            <p className="text-sm text-gray-500">Sales breakdown by category</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Products</CardTitle>
            <p className="text-sm text-gray-500">By revenue generated</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topProducts} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#f43f5e" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
            <p className="text-sm text-gray-500">Where your visitors come from</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trafficSources}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="source" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="visits" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics Table */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b">
              <div>
                <p className="text-sm">Customer Satisfaction</p>
                <p className="text-xs text-gray-500">Based on 1,247 reviews</p>
              </div>
              <div className="text-right">
                <p className="text-xl">4.6/5.0</p>
                <p className="text-xs text-green-600">+0.2 from last month</p>
              </div>
            </div>
            <div className="flex items-center justify-between pb-3 border-b">
              <div>
                <p className="text-sm">Average Delivery Time</p>
                <p className="text-xs text-gray-500">From order to delivery</p>
              </div>
              <div className="text-right">
                <p className="text-xl">3.2 days</p>
                <p className="text-xs text-green-600">-0.5 days improvement</p>
              </div>
            </div>
            <div className="flex items-center justify-between pb-3 border-b">
              <div>
                <p className="text-sm">Product Return Rate</p>
                <p className="text-xs text-gray-500">Returns vs total orders</p>
              </div>
              <div className="text-right">
                <p className="text-xl">2.8%</p>
                <p className="text-xs text-red-600">+0.3% increase</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">Repeat Customer Rate</p>
                <p className="text-xs text-gray-500">Customers who return</p>
              </div>
              <div className="text-right">
                <p className="text-xl">42.5%</p>
                <p className="text-xs text-green-600">+5.2% increase</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
