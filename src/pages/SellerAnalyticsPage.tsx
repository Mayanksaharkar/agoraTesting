import { BarChart3, TrendingUp, ArrowUpRight, IndianRupee, ShoppingCart, Eye, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const monthlyRevenue = [
  { month: 'Sep', revenue: 12400, orders: 28 },
  { month: 'Oct', revenue: 18200, orders: 42 },
  { month: 'Nov', revenue: 15800, orders: 36 },
  { month: 'Dec', revenue: 28600, orders: 68 },
  { month: 'Jan', revenue: 22100, orders: 52 },
  { month: 'Feb', revenue: 31500, orders: 74 },
];

const categoryBreakdown = [
  { name: 'Puja Items', value: 35 },
  { name: 'Rudraksha', value: 25 },
  { name: 'Gemstones', value: 20 },
  { name: 'Yantras', value: 12 },
  { name: 'Others', value: 8 },
];

const topProducts = [
  { name: 'Camphor Pack (100g)', sold: 890, revenue: 132610 },
  { name: 'Tulsi Mala', sold: 678, revenue: 270522 },
  { name: 'Incense Sticks Combo', sold: 512, revenue: 306688 },
  { name: 'Puja Thali Premium', sold: 234, revenue: 303966 },
  { name: 'Rudraksha Mala (5 Mukhi)', sold: 156, revenue: 389844 },
];

const COLORS = ['hsl(var(--primary))', '#8B5CF6', '#14B8A6', '#F59E0B', '#6B7280'];

const trafficData = [
  { day: 'Mon', views: 120, conversions: 8 },
  { day: 'Tue', views: 180, conversions: 12 },
  { day: 'Wed', views: 95, conversions: 6 },
  { day: 'Thu', views: 210, conversions: 15 },
  { day: 'Fri', views: 275, conversions: 20 },
  { day: 'Sat', views: 240, conversions: 18 },
  { day: 'Sun', views: 160, conversions: 10 },
];

export default function SellerAnalyticsPage() {
  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-foreground">Analytics</h1>
            <p className="text-xs text-muted-foreground">Track your store performance</p>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Revenue', value: '₹1,28,600', change: '+18.2%', icon: <IndianRupee className="w-5 h-5" /> },
            { label: 'Total Orders', value: '342', change: '+12.5%', icon: <ShoppingCart className="w-5 h-5" /> },
            { label: 'Page Views', value: '12,540', change: '+8.3%', icon: <Eye className="w-5 h-5" /> },
            { label: 'Conversion Rate', value: '6.8%', change: '+1.2%', icon: <TrendingUp className="w-5 h-5" /> },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground">{s.icon}</div>
                  <span className="flex items-center text-xs text-green-400 font-medium"><ArrowUpRight className="w-3 h-3" />{s.change}</span>
                </div>
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle className="text-sm">Revenue & Orders Trend</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Legend />
                  <Bar yAxisId="left" dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Revenue (₹)" />
                  <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#8B5CF6" strokeWidth={2} name="Orders" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-sm">Sales by Category</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={categoryBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {categoryBreakdown.map((_, i) => (<Cell key={i} fill={COLORS[i % COLORS.length]} />))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Traffic & Top Products */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle className="text-sm">Traffic & Conversions (This Week)</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Legend />
                  <Line type="monotone" dataKey="views" stroke="hsl(var(--primary))" strokeWidth={2} name="Page Views" />
                  <Line type="monotone" dataKey="conversions" stroke="#14B8A6" strokeWidth={2} name="Conversions" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-sm">Top Products by Units Sold</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((p, i) => (
                  <div key={p.name} className="flex items-center gap-3">
                    <span className="text-sm font-bold text-muted-foreground w-4">{i + 1}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium truncate">{p.name}</p>
                      <div className="w-full bg-secondary rounded-full h-1.5 mt-1">
                        <div className="h-1.5 rounded-full gold-gradient" style={{ width: `${(p.sold / topProducts[0].sold) * 100}%` }} />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">{p.sold}</p>
                      <p className="text-[10px] text-muted-foreground">₹{(p.revenue / 1000).toFixed(0)}k</p>
                    </div>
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
