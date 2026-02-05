import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Search, Eye, Package, Truck, CheckCircle, XCircle } from 'lucide-react';

interface Order {
  id: string;
  customer: string;
  products: number;
  amount: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
  paymentStatus: 'Paid' | 'Unpaid' | 'Refunded';
}

const orders: Order[] = [
  {
    id: 'ORD-2847',
    customer: 'Priya Sharma',
    products: 2,
    amount: 4298,
    status: 'Delivered',
    date: '2026-02-03',
    paymentStatus: 'Paid'
  },
  {
    id: 'ORD-2846',
    customer: 'Rahul Verma',
    products: 1,
    amount: 3999,
    status: 'Shipped',
    date: '2026-02-02',
    paymentStatus: 'Paid'
  },
  {
    id: 'ORD-2845',
    customer: 'Ananya Patel',
    products: 3,
    amount: 6297,
    status: 'Processing',
    date: '2026-02-02',
    paymentStatus: 'Paid'
  },
  {
    id: 'ORD-2844',
    customer: 'Vikram Singh',
    products: 1,
    amount: 2499,
    status: 'Pending',
    date: '2026-02-01',
    paymentStatus: 'Unpaid'
  },
  {
    id: 'ORD-2843',
    customer: 'Sneha Reddy',
    products: 2,
    amount: 5498,
    status: 'Cancelled',
    date: '2026-01-31',
    paymentStatus: 'Refunded'
  },
  {
    id: 'ORD-2842',
    customer: 'Arjun Kapoor',
    products: 1,
    amount: 1799,
    status: 'Delivered',
    date: '2026-01-30',
    paymentStatus: 'Paid'
  },
  {
    id: 'ORD-2841',
    customer: 'Divya Iyer',
    products: 4,
    amount: 8996,
    status: 'Shipped',
    date: '2026-01-30',
    paymentStatus: 'Paid'
  },
  {
    id: 'ORD-2840',
    customer: 'Karthik Menon',
    products: 2,
    amount: 5998,
    status: 'Processing',
    date: '2026-01-29',
    paymentStatus: 'Paid'
  },
];

export function Orders() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Shipped':
        return 'bg-purple-100 text-purple-800';
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
    }
  };

  const getPaymentStatusColor = (status: Order['paymentStatus']) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-800';
      case 'Unpaid':
        return 'bg-orange-100 text-orange-800';
      case 'Refunded':
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'Pending':
        return Package;
      case 'Processing':
        return Package;
      case 'Shipped':
        return Truck;
      case 'Delivered':
        return CheckCircle;
      case 'Cancelled':
        return XCircle;
    }
  };

  const statusCounts = {
    all: orders.length,
    Pending: orders.filter(o => o.status === 'Pending').length,
    Processing: orders.filter(o => o.status === 'Processing').length,
    Shipped: orders.filter(o => o.status === 'Shipped').length,
    Delivered: orders.filter(o => o.status === 'Delivered').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Orders</h1>
        <p className="text-gray-500">Manage and track your orders</p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card className="cursor-pointer hover:border-pink-600 transition-colors" onClick={() => setStatusFilter('all')}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{statusCounts.all}</div>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-pink-600 transition-colors" onClick={() => setStatusFilter('Pending')}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-yellow-600">{statusCounts.Pending}</div>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-pink-600 transition-colors" onClick={() => setStatusFilter('Processing')}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Processing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">{statusCounts.Processing}</div>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-pink-600 transition-colors" onClick={() => setStatusFilter('Shipped')}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Shipped</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-purple-600">{statusCounts.Shipped}</div>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-pink-600 transition-colors" onClick={() => setStatusFilter('Delivered')}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Delivered</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{statusCounts.Delivered}</div>
          </CardContent>
        </Card>
      </div>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search orders by ID or customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Orders</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Processing">Processing</SelectItem>
                <SelectItem value="Shipped">Shipped</SelectItem>
                <SelectItem value="Delivered">Delivered</SelectItem>
                <SelectItem value="Cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const StatusIcon = getStatusIcon(order.status);
                return (
                  <TableRow key={order.id}>
                    <TableCell>
                      <span className="font-medium">{order.id}</span>
                    </TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>{order.products} items</TableCell>
                    <TableCell>₹{order.amount.toLocaleString()}</TableCell>
                    <TableCell>{new Date(order.date).toLocaleDateString('en-IN')}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getPaymentStatusColor(order.paymentStatus)}>
                        {order.paymentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusColor(order.status)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
