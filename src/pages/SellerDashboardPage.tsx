import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ShoppingCart, TrendingUp, AlertTriangle, Eye, IndianRupee, ArrowUpRight, ArrowDownRight, Star, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const revenueData = [
  { month: 'Sep', revenue: 12400 },
  { month: 'Oct', revenue: 18200 },
  { month: 'Nov', revenue: 15800 },
  { month: 'Dec', revenue: 28600 },
  { month: 'Jan', revenue: 22100 },
  { month: 'Feb', revenue: 31500 },
];

const orderTrendData = [
  { day: 'Mon', orders: 8 },
  { day: 'Tue', orders: 12 },
  { day: 'Wed', orders: 6 },
  { day: 'Thu', orders: 15 },
  { day: 'Fri', orders: 20 },
  { day: 'Sat', orders: 18 },
  { day: 'Sun', orders: 10 },
];

const recentOrders = [
  { id: 'ORD-1001', product: 'Rudraksha Mala (5 Mukhi)', customer: 'Rahul Sharma', amount: 2499, status: 'processing', date: '2026-02-28' },
  { id: 'ORD-1002', product: 'Navgraha Yantra Set', customer: 'Priya Singh', amount: 4999, status: 'shipped', date: '2026-02-27' },
  { id: 'ORD-1003', product: 'Puja Thali Premium', customer: 'Amit Patel', amount: 1299, status: 'delivered', date: '2026-02-26' },
  { id: 'ORD-1004', product: 'Gemstone Ring - Blue Sapphire', customer: 'Sneha Gupta', amount: 8999, status: 'pending', date: '2026-02-28' },
  { id: 'ORD-1005', product: 'Incense Sticks Combo', customer: 'Vikram Joshi', amount: 599, status: 'delivered', date: '2026-02-25' },
];

const lowStockProducts = [
  { name: 'Rudraksha Mala (5 Mukhi)', stock: 3, image: '📿' },
  { name: 'Camphor Pack (100g)', stock: 5, image: '🕯️' },
  { name: 'Sandalwood Powder', stock: 2, image: '🪵' },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  processing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  shipped: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  delivered: 'bg-green-500/20 text-green-400 border-green-500/30',
};

export default function SellerDashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-foreground">Dashboard</h1>
            <p className="text-xs text-muted-foreground">Welcome back! Here's your store overview</p>
          </div>
          <Button onClick={() => navigate('/seller/products/new')} className="gold-gradient text-primary-foreground">
            <Package className="w-4 h-4 mr-2" />Add Product
          </Button>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Revenue', value: '₹1,28,600', icon: <IndianRupee className="w-5 h-5" />, change: '+18.2%', up: true },
            { label: 'Total Orders', value: '342', icon: <ShoppingCart className="w-5 h-5" />, change: '+12.5%', up: true },
            { label: 'Active Products', value: '48', icon: <Package className="w-5 h-5" />, change: '+3', up: true },
            { label: 'Avg Rating', value: '4.6', icon: <Star className="w-5 h-5" />, change: '+0.2', up: true },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground">{stat.icon}</div>
                  <span className={`flex items-center gap-1 text-xs font-medium ${stat.up ? 'text-green-400' : 'text-red-400'}`}>
                    {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle className="text-sm">Monthly Revenue</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-sm">Weekly Orders</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={orderTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Line type="monotone" dataKey="orders" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: 'hsl(var(--primary))' }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row: Low Stock + Recent Orders */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Low Stock Alert */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />Low Stock Alert
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {lowStockProducts.map((p) => (
                <div key={p.name} className="flex items-center gap-3">
                  <span className="text-xl">{p.image}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{p.name}</p>
                    <p className="text-xs text-destructive">{p.stock} left</p>
                  </div>
                  <Button size="sm" variant="outline" className="text-xs">Restock</Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm">Recent Orders</CardTitle>
              <Button size="sm" variant="ghost" onClick={() => navigate('/seller/orders')}>View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{order.id}</p>
                        <Badge variant="outline" className={statusColors[order.status]}>{order.status}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{order.product}</p>
                      <p className="text-xs text-muted-foreground">{order.customer} • {order.date}</p>
                    </div>
                    <p className="text-sm font-semibold">₹{order.amount.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
