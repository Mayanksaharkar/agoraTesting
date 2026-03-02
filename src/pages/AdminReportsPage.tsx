import { useState } from 'react';
import { FileBarChart, Download, Calendar, TrendingUp, Users, Phone, ShoppingCart, IndianRupee } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';

interface DailyReport {
  date: string;
  newUsers: number;
  activeUsers: number;
  calls: number;
  callRevenue: number;
  orders: number;
  orderRevenue: number;
  courseEnrollments: number;
  courseRevenue: number;
  totalRevenue: number;
}

const dailyReports: DailyReport[] = [
  { date: '2026-02-28', newUsers: 45, activeUsers: 4820, calls: 198, callRevenue: 62400, orders: 134, orderRevenue: 89200, courseEnrollments: 23, courseRevenue: 11500, totalRevenue: 163100 },
  { date: '2026-02-27', newUsers: 38, activeUsers: 4560, calls: 178, callRevenue: 58900, orders: 122, orderRevenue: 78500, courseEnrollments: 19, courseRevenue: 9500, totalRevenue: 146900 },
  { date: '2026-02-26', newUsers: 52, activeUsers: 5100, calls: 212, callRevenue: 68500, orders: 145, orderRevenue: 92300, courseEnrollments: 28, courseRevenue: 14000, totalRevenue: 174800 },
  { date: '2026-02-25', newUsers: 41, activeUsers: 4780, calls: 185, callRevenue: 59200, orders: 128, orderRevenue: 82100, courseEnrollments: 21, courseRevenue: 10500, totalRevenue: 151800 },
  { date: '2026-02-24', newUsers: 36, activeUsers: 4200, calls: 165, callRevenue: 52100, orders: 108, orderRevenue: 68900, courseEnrollments: 15, courseRevenue: 7500, totalRevenue: 128500 },
  { date: '2026-02-23', newUsers: 48, activeUsers: 5300, calls: 225, callRevenue: 72000, orders: 156, orderRevenue: 98400, courseEnrollments: 32, courseRevenue: 16000, totalRevenue: 186400 },
  { date: '2026-02-22', newUsers: 43, activeUsers: 5050, calls: 201, callRevenue: 64800, orders: 142, orderRevenue: 91200, courseEnrollments: 26, courseRevenue: 13000, totalRevenue: 169000 },
];

const summaryCards = [
  { label: 'Weekly Revenue', value: '₹11,20,500', change: '+12.5%', icon: <IndianRupee className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
  { label: 'Weekly Users', value: '303 new', change: '+8.2%', icon: <Users className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
  { label: 'Weekly Calls', value: '1,364', change: '+5.4%', icon: <Phone className="w-5 h-5 text-purple-500" />, bg: 'bg-purple-500/10' },
  { label: 'Weekly Orders', value: '935', change: '+15.2%', icon: <ShoppingCart className="w-5 h-5 text-orange-500" />, bg: 'bg-orange-500/10' },
];

export default function AdminReportsPage() {
  const [period, setPeriod] = useState('week');
  const [activeTab, setActiveTab] = useState('daily');

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Reports</h1>
          <p className="text-muted-foreground">Platform usage reports and data exports</p>
        </div>
        <div className="flex gap-2 items-center">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline"><Download className="w-4 h-4 mr-2" />Export CSV</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {summaryCards.map((s) => (
          <Card key={s.label} className="border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${s.bg}`}>{s.icon}</div>
              <div>
                <p className="text-xl font-bold">{s.value}</p>
                <div className="flex items-center gap-1">
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <Badge variant="outline" className="text-[10px] text-green-600"><TrendingUp className="w-3 h-3 mr-0.5" />{s.change}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="daily"><Calendar className="w-4 h-4 mr-1.5" />Daily Reports</TabsTrigger>
          <TabsTrigger value="exports"><FileBarChart className="w-4 h-4 mr-1.5" />Saved Exports</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="mt-4">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">New Users</TableHead>
                    <TableHead className="text-right">DAU</TableHead>
                    <TableHead className="text-right">Calls</TableHead>
                    <TableHead className="text-right">Call Rev.</TableHead>
                    <TableHead className="text-right">Orders</TableHead>
                    <TableHead className="text-right">Order Rev.</TableHead>
                    <TableHead className="text-right">Course Enr.</TableHead>
                    <TableHead className="text-right">Course Rev.</TableHead>
                    <TableHead className="text-right font-bold">Total Revenue</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dailyReports.map((report) => (
                    <TableRow key={report.date}>
                      <TableCell className="font-medium">{report.date}</TableCell>
                      <TableCell className="text-right">{report.newUsers}</TableCell>
                      <TableCell className="text-right">{report.activeUsers.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{report.calls}</TableCell>
                      <TableCell className="text-right">₹{report.callRevenue.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{report.orders}</TableCell>
                      <TableCell className="text-right">₹{report.orderRevenue.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{report.courseEnrollments}</TableCell>
                      <TableCell className="text-right">₹{report.courseRevenue.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-bold">₹{report.totalRevenue.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-muted/50 font-bold">
                    <TableCell>Total</TableCell>
                    <TableCell className="text-right">{dailyReports.reduce((s, r) => s + r.newUsers, 0)}</TableCell>
                    <TableCell className="text-right">-</TableCell>
                    <TableCell className="text-right">{dailyReports.reduce((s, r) => s + r.calls, 0).toLocaleString()}</TableCell>
                    <TableCell className="text-right">₹{dailyReports.reduce((s, r) => s + r.callRevenue, 0).toLocaleString()}</TableCell>
                    <TableCell className="text-right">{dailyReports.reduce((s, r) => s + r.orders, 0)}</TableCell>
                    <TableCell className="text-right">₹{dailyReports.reduce((s, r) => s + r.orderRevenue, 0).toLocaleString()}</TableCell>
                    <TableCell className="text-right">{dailyReports.reduce((s, r) => s + r.courseEnrollments, 0)}</TableCell>
                    <TableCell className="text-right">₹{dailyReports.reduce((s, r) => s + r.courseRevenue, 0).toLocaleString()}</TableCell>
                    <TableCell className="text-right">₹{dailyReports.reduce((s, r) => s + r.totalRevenue, 0).toLocaleString()}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exports" className="mt-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'User Data Export', desc: 'All registered users with profile info', type: 'CSV', size: '2.4 MB', date: '2026-02-28' },
              { name: 'Transaction Report', desc: 'All financial transactions this month', type: 'CSV', size: '5.1 MB', date: '2026-02-28' },
              { name: 'Call History Export', desc: 'Complete call logs with durations & amounts', type: 'CSV', size: '3.8 MB', date: '2026-02-27' },
              { name: 'Astrologer Performance', desc: 'Monthly astrologer performance metrics', type: 'XLSX', size: '1.2 MB', date: '2026-02-25' },
              { name: 'Product Catalog', desc: 'All seller products with pricing', type: 'CSV', size: '890 KB', date: '2026-02-20' },
              { name: 'Revenue Report Q4 2025', desc: 'Quarterly revenue breakdown', type: 'PDF', size: '4.5 MB', date: '2026-01-15' },
            ].map((exp) => (
              <Card key={exp.name} className="border-border/50">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm">{exp.name}</CardTitle>
                    <Badge variant="outline" className="text-[10px]">{exp.type}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground mb-3">{exp.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{exp.size} · {exp.date}</span>
                    <Button variant="outline" size="sm"><Download className="w-3 h-3 mr-1.5" />Download</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
