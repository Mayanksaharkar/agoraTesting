import { useState } from 'react';
import { BarChart3, Users, Phone, ShoppingCart, IndianRupee, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const monthlyData = [
  { month: 'Sep', users: 8200, astrologers: 280, sellers: 52, revenue: 980000, calls: 3200, orders: 1800 },
  { month: 'Oct', users: 9100, astrologers: 295, sellers: 58, revenue: 1120000, calls: 3800, orders: 2100 },
  { month: 'Nov', users: 9800, astrologers: 310, sellers: 65, revenue: 1350000, calls: 4200, orders: 2500 },
  { month: 'Dec', users: 10500, astrologers: 318, sellers: 72, revenue: 1580000, calls: 4800, orders: 2900 },
  { month: 'Jan', users: 11200, astrologers: 330, sellers: 80, revenue: 1650000, calls: 5100, orders: 3200 },
  { month: 'Feb', users: 12458, astrologers: 342, sellers: 89, revenue: 1845600, calls: 5600, orders: 3800 },
];

const revenueBreakdown = [
  { name: 'Consultations', value: 980000, color: '#6366f1' },
  { name: 'Courses', value: 320000, color: '#f59e0b' },
  { name: 'E-Commerce', value: 420000, color: '#10b981' },
  { name: 'Remedies', value: 125600, color: '#ef4444' },
];

const dailyActiveUsers = [
  { day: 'Mon', dau: 3200, sessions: 8500 },
  { day: 'Tue', dau: 3800, sessions: 9200 },
  { day: 'Wed', dau: 4100, sessions: 10500 },
  { day: 'Thu', dau: 3900, sessions: 9800 },
  { day: 'Fri', dau: 4500, sessions: 11200 },
  { day: 'Sat', dau: 5200, sessions: 13500 },
  { day: 'Sun', dau: 5800, sessions: 14200 },
];

const topAstrologerStats = [
  { name: 'Pandit Sharma', calls: 342, earnings: 85000, rating: 4.9 },
  { name: 'Astro Gupta', calls: 298, earnings: 74500, rating: 4.8 },
  { name: 'Jyotishi Devi', calls: 276, earnings: 55200, rating: 4.7 },
  { name: 'Guru Bhandarkar', calls: 234, earnings: 58500, rating: 4.6 },
  { name: 'Dr. Tiwari', calls: 210, earnings: 52500, rating: 4.5 },
];

const callsByType = [
  { name: 'Audio', value: 3200, color: '#6366f1' },
  { name: 'Chat', value: 1800, color: '#10b981' },
  { name: 'Video', value: 600, color: '#f59e0b' },
];

export default function AdminAnalyticsPage() {
  const [period, setPeriod] = useState('monthly');

  const kpis = [
    { label: 'Total Revenue', value: '₹18,45,600', change: '+11.8%', up: true, icon: <IndianRupee className="w-5 h-5 text-green-500" /> },
    { label: 'Total Users', value: '12,458', change: '+11.2%', up: true, icon: <Users className="w-5 h-5 text-blue-500" /> },
    { label: 'Total Calls', value: '5,600', change: '+9.8%', up: true, icon: <Phone className="w-5 h-5 text-purple-500" /> },
    { label: 'Total Orders', value: '3,800', change: '+18.8%', up: true, icon: <ShoppingCart className="w-5 h-5 text-orange-500" /> },
    { label: 'Avg Call Duration', value: '24.5 min', change: '-2.1%', up: false, icon: <BarChart3 className="w-5 h-5 text-indigo-500" /> },
    { label: 'Conversion Rate', value: '8.2%', change: '+0.5%', up: true, icon: <TrendingUp className="w-5 h-5 text-teal-500" /> },
  ];

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Analytics</h1>
          <p className="text-muted-foreground">Platform performance metrics and insights</p>
        </div>
        <Tabs value={period} onValueChange={setPeriod}>
          <TabsList><TabsTrigger value="weekly">Weekly</TabsTrigger><TabsTrigger value="monthly">Monthly</TabsTrigger><TabsTrigger value="yearly">Yearly</TabsTrigger></TabsList>
        </Tabs>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">{kpi.icon}<Badge variant="outline" className={`text-[10px] ${kpi.up ? 'text-green-600' : 'text-red-600'}`}>{kpi.up ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}{kpi.change}</Badge></div>
              <p className="text-lg font-bold">{kpi.value}</p>
              <p className="text-[10px] text-muted-foreground">{kpi.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue & Growth Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-border/50">
          <CardHeader><CardTitle className="text-sm">Revenue Trend</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
                <Tooltip formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="#6366f1" fillOpacity={0.15} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader><CardTitle className="text-sm">Revenue Breakdown</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={revenueBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {revenueBreakdown.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* User & Call Analytics */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-border/50">
          <CardHeader><CardTitle className="text-sm">User Growth</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2} name="Users" />
                <Line type="monotone" dataKey="astrologers" stroke="#f59e0b" strokeWidth={2} name="Astrologers" />
                <Line type="monotone" dataKey="sellers" stroke="#10b981" strokeWidth={2} name="Sellers" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader><CardTitle className="text-sm">Daily Active Users</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={dailyActiveUsers}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Legend />
                <Bar dataKey="dau" fill="#6366f1" name="Active Users" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sessions" fill="#6366f133" name="Sessions" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Call Distribution & Top Performers */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-border/50">
          <CardHeader><CardTitle className="text-sm">Calls by Type</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={callsByType} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {callsByType.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader><CardTitle className="text-sm">Top Performing Astrologers</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topAstrologerStats.map((ast, idx) => (
                <div key={ast.name} className="flex items-center gap-3">
                  <span className="text-sm font-bold text-muted-foreground w-6">#{idx + 1}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{ast.name}</p>
                    <p className="text-xs text-muted-foreground">{ast.calls} calls · ₹{ast.earnings.toLocaleString()} earned</p>
                  </div>
                  <Badge variant="outline" className="text-xs">★ {ast.rating}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
