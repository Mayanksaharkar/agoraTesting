import { useState } from 'react';
import {
  Users, Star, Store, IndianRupee, Phone, TrendingUp, TrendingDown,
  ShoppingBag, BookOpen, Eye, ArrowUpRight, ArrowDownRight, Activity,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from 'recharts';

const statsCards = [
  { label: 'Total Users', value: '12,458', change: '+8.2%', up: true, icon: <Users className="w-5 h-5" />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { label: 'Total Astrologers', value: '342', change: '+12.5%', up: true, icon: <Star className="w-5 h-5" />, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { label: 'Total Sellers', value: '89', change: '+4.1%', up: true, icon: <Store className="w-5 h-5" />, color: 'text-green-500', bg: 'bg-green-500/10' },
  { label: 'Monthly Revenue', value: '₹18,45,600', change: '+15.3%', up: true, icon: <IndianRupee className="w-5 h-5" />, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { label: 'Active Calls', value: '28', change: '-2.1%', up: false, icon: <Phone className="w-5 h-5" />, color: 'text-red-500', bg: 'bg-red-500/10' },
  { label: 'Total Orders', value: '4,567', change: '+22.8%', up: true, icon: <ShoppingBag className="w-5 h-5" />, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
];

const revenueData = [
  { month: 'Jul', revenue: 820000, consultations: 2100, orders: 340 },
  { month: 'Aug', revenue: 950000, consultations: 2450, orders: 380 },
  { month: 'Sep', revenue: 1100000, consultations: 2800, orders: 420 },
  { month: 'Oct', revenue: 1250000, consultations: 3100, orders: 460 },
  { month: 'Nov', revenue: 1400000, consultations: 3400, orders: 510 },
  { month: 'Dec', revenue: 1600000, consultations: 3800, orders: 580 },
  { month: 'Jan', revenue: 1750000, consultations: 4100, orders: 620 },
  { month: 'Feb', revenue: 1845600, consultations: 4350, orders: 660 },
];

const userGrowthData = [
  { month: 'Jul', users: 8200, astrologers: 210, sellers: 52 },
  { month: 'Aug', users: 8900, astrologers: 230, sellers: 58 },
  { month: 'Sep', users: 9500, astrologers: 255, sellers: 64 },
  { month: 'Oct', users: 10200, astrologers: 275, sellers: 70 },
  { month: 'Nov', users: 10900, astrologers: 300, sellers: 76 },
  { month: 'Dec', users: 11500, astrologers: 318, sellers: 82 },
  { month: 'Jan', users: 12000, astrologers: 330, sellers: 86 },
  { month: 'Feb', users: 12458, astrologers: 342, sellers: 89 },
];

const revenueSplitData = [
  { name: 'Consultations', value: 980000, color: '#f59e0b' },
  { name: 'Courses', value: 380000, color: '#3b82f6' },
  { name: 'E-Commerce', value: 320000, color: '#10b981' },
  { name: 'Remedies', value: 165600, color: '#8b5cf6' },
];

const recentActivities = [
  { id: 1, type: 'user', text: 'New user registered: Amit Verma', time: '2 min ago', icon: <Users className="w-4 h-4" /> },
  { id: 2, type: 'astrologer', text: 'Astrologer Pandit Sharma went online', time: '5 min ago', icon: <Star className="w-4 h-4" /> },
  { id: 3, type: 'order', text: 'New order #ORD-4567 placed — ₹2,450', time: '8 min ago', icon: <ShoppingBag className="w-4 h-4" /> },
  { id: 4, type: 'call', text: 'Call completed: User Priya ↔ Astrologer Gupta (18 min)', time: '12 min ago', icon: <Phone className="w-4 h-4" /> },
  { id: 5, type: 'seller', text: 'Seller "Divine Gems" submitted KYC documents', time: '15 min ago', icon: <Store className="w-4 h-4" /> },
  { id: 6, type: 'blog', text: 'Blog "Saturn Transit 2026" approved', time: '20 min ago', icon: <BookOpen className="w-4 h-4" /> },
  { id: 7, type: 'call', text: 'User Rahul reported call #CALL-8890 for poor quality', time: '25 min ago', icon: <Phone className="w-4 h-4" /> },
  { id: 8, type: 'astrologer', text: 'Withdrawal request: Jyotishi Devi — ₹15,000', time: '30 min ago', icon: <IndianRupee className="w-4 h-4" /> },
];

const pendingApprovals = [
  { id: 1, type: 'Astrologer', name: 'Ravi Shankar', action: 'Verification', time: '1h ago' },
  { id: 2, type: 'Seller', name: 'Crystal Palace', action: 'KYC Approval', time: '2h ago' },
  { id: 3, type: 'Blog', name: 'Mercury Retrograde Guide', action: 'Content Review', time: '3h ago' },
  { id: 4, type: 'Course', name: 'Vedic Astrology Basics', action: 'Publication', time: '4h ago' },
  { id: 5, type: 'Withdrawal', name: 'Pandit Gupta — ₹22,000', action: 'Payment', time: '5h ago' },
  { id: 6, type: 'Blog', name: 'Rahu-Ketu Remedies', action: 'Content Review', time: '6h ago' },
];

const topAstrologers = [
  { rank: 1, name: 'Pandit Sharma', rating: 4.9, calls: 856, revenue: '₹3,45,000', status: 'Online' },
  { rank: 2, name: 'Jyotishi Devi', rating: 4.8, calls: 742, revenue: '₹2,98,000', status: 'Online' },
  { rank: 3, name: 'Astro Gupta', rating: 4.8, calls: 698, revenue: '₹2,75,000', status: 'Busy' },
  { rank: 4, name: 'Dr. Tiwari', rating: 4.7, calls: 621, revenue: '₹2,50,000', status: 'Offline' },
  { rank: 5, name: 'Rishi Kapoor', rating: 4.7, calls: 589, revenue: '₹2,35,000', status: 'Online' },
];

export default function AdminDashboardPage() {
  const [period] = useState('monthly');

  return (
    <div className="flex-1 p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Platform overview & real-time metrics</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Activity className="w-3 h-3 text-green-500" />
            System Healthy
          </Badge>
          <Badge variant="outline">Last updated: Just now</Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statsCards.map((stat) => (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <span className={stat.color}>{stat.icon}</span>
                </div>
                <Badge variant="outline" className={`text-[10px] ${stat.up ? 'text-green-600' : 'text-red-500'}`}>
                  {stat.up ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                  {stat.change}
                </Badge>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue, consultations & orders</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="revenue" className="space-y-4">
              <TabsList>
                <TabsTrigger value="revenue">Revenue</TabsTrigger>
                <TabsTrigger value="consultations">Consultations</TabsTrigger>
                <TabsTrigger value="orders">Orders</TabsTrigger>
              </TabsList>
              <TabsContent value="revenue">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                    <Tooltip formatter={(v: number) => [`₹${v.toLocaleString()}`, 'Revenue']} />
                    <Bar dataKey="revenue" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </TabsContent>
              <TabsContent value="consultations">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Line type="monotone" dataKey="consultations" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </TabsContent>
              <TabsContent value="orders">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="orders" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Revenue Split Pie */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">Revenue Split</CardTitle>
            <CardDescription>This month's breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={revenueSplitData}
                  cx="50%" cy="50%"
                  innerRadius={60} outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {revenueSplitData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => `₹${v.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* User Growth + Top Astrologers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">User Growth</CardTitle>
            <CardDescription>Monthly registration trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} name="Users" />
                <Line type="monotone" dataKey="astrologers" stroke="#f59e0b" strokeWidth={2} name="Astrologers" />
                <Line type="monotone" dataKey="sellers" stroke="#10b981" strokeWidth={2} name="Sellers" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Astrologers */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">Top Astrologers</CardTitle>
            <CardDescription>By revenue this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topAstrologers.map((a) => (
                <div key={a.rank} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-sm font-bold text-amber-600">
                    #{a.rank}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{a.name}</p>
                    <p className="text-xs text-muted-foreground">{a.calls} calls · ⭐ {a.rating}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{a.revenue}</p>
                    <Badge variant={a.status === 'Online' ? 'default' : a.status === 'Busy' ? 'secondary' : 'outline'} className="text-[10px]">
                      {a.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity + Pending Approvals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <CardDescription>Platform-wide events</CardDescription>
              </div>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="p-1.5 rounded-full bg-muted">
                    {activity.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{activity.text}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Approvals */}
        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Pending Approvals</CardTitle>
                <CardDescription>Items requiring admin action</CardDescription>
              </div>
              <Badge variant="destructive">{pendingApprovals.length}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingApprovals.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors">
                  <Badge variant="outline" className="text-[10px] shrink-0">{item.type}</Badge>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.action} · {item.time}</p>
                  </div>
                  <div className="flex gap-1">
                    <Button size="sm" variant="default" className="h-7 text-xs">Review</Button>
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
