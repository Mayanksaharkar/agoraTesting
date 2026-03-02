import { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle, XCircle, Server, Database, Wifi, Shield, Clock, MoreHorizontal, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type AlertSeverity = 'Critical' | 'Warning' | 'Info';
type AlertStatus = 'Active' | 'Acknowledged' | 'Resolved';

interface DummyAlert {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  status: AlertStatus;
  source: string;
  triggeredAt: string;
  resolvedAt: string | null;
}

const dummyAlerts: DummyAlert[] = [
  { id: 'ALT001', title: 'Database Connection Pool Exhausted', description: 'MongoDB connection pool utilization has exceeded 90%. New connections may fail. Consider scaling up the database cluster.', severity: 'Critical', status: 'Active', source: 'Database Monitor', triggeredAt: '2026-02-28 14:35:00', resolvedAt: null },
  { id: 'ALT002', title: 'Payment Gateway Timeout', description: 'Razorpay webhook responses are taking >5s. 12 payment confirmations are delayed. Users may see pending payments.', severity: 'Critical', status: 'Active', source: 'Payment Service', triggeredAt: '2026-02-28 14:20:00', resolvedAt: null },
  { id: 'ALT003', title: 'High API Response Time', description: 'Average API response time has increased to 2.8s (threshold: 2s). Affected endpoints: /api/astrologers, /api/calls.', severity: 'Warning', status: 'Active', source: 'API Monitor', triggeredAt: '2026-02-28 13:45:00', resolvedAt: null },
  { id: 'ALT004', title: 'Socket.io Reconnection Spike', description: '450 socket reconnections in the last 10 minutes. This may indicate network issues or server instability.', severity: 'Warning', status: 'Acknowledged', source: 'Socket Monitor', triggeredAt: '2026-02-28 12:30:00', resolvedAt: null },
  { id: 'ALT005', title: 'Disk Space Low on Upload Server', description: 'Upload server /uploads partition is at 87% capacity. Auto-cleanup of old temp files recommended.', severity: 'Warning', status: 'Acknowledged', source: 'Server Monitor', triggeredAt: '2026-02-28 10:00:00', resolvedAt: null },
  { id: 'ALT006', title: 'Failed Login Attempts Spike', description: '85 failed login attempts from 12 unique IPs in the last hour. Potential brute force attack detected. IPs have been rate-limited.', severity: 'Warning', status: 'Active', source: 'Security Monitor', triggeredAt: '2026-02-28 09:15:00', resolvedAt: null },
  { id: 'ALT007', title: 'Agora Token Generation Failure', description: 'Video call token generation failed 3 times in succession. Agora API key may be expiring. Check configuration.', severity: 'Critical', status: 'Resolved', source: 'Call Service', triggeredAt: '2026-02-27 22:00:00', resolvedAt: '2026-02-27 22:45:00' },
  { id: 'ALT008', title: 'Daily Backup Completed', description: 'Scheduled database backup completed successfully. Backup size: 4.2 GB. Stored in S3.', severity: 'Info', status: 'Resolved', source: 'Backup Service', triggeredAt: '2026-02-28 03:00:00', resolvedAt: '2026-02-28 03:15:00' },
  { id: 'ALT009', title: 'SSL Certificate Expiring Soon', description: 'SSL certificate for api.ekbhavishya.com expires in 15 days. Auto-renewal is configured but verify DNS settings.', severity: 'Info', status: 'Active', source: 'SSL Monitor', triggeredAt: '2026-02-27 06:00:00', resolvedAt: null },
];

const severityColors: Record<AlertSeverity, string> = {
  Critical: 'bg-red-500/10 text-red-600 border-red-500/30',
  Warning: 'bg-amber-500/10 text-amber-600 border-amber-500/30',
  Info: 'bg-blue-500/10 text-blue-600 border-blue-500/30',
};

const severityIcons: Record<AlertSeverity, JSX.Element> = {
  Critical: <XCircle className="w-5 h-5 text-red-500" />,
  Warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
  Info: <Bell className="w-5 h-5 text-blue-500" />,
};

const sourceIcons: Record<string, JSX.Element> = {
  'Database Monitor': <Database className="w-4 h-4" />,
  'Payment Service': <Shield className="w-4 h-4" />,
  'API Monitor': <Server className="w-4 h-4" />,
  'Socket Monitor': <Wifi className="w-4 h-4" />,
  'Server Monitor': <Server className="w-4 h-4" />,
  'Security Monitor': <Shield className="w-4 h-4" />,
  'Call Service': <Wifi className="w-4 h-4" />,
  'Backup Service': <Database className="w-4 h-4" />,
  'SSL Monitor': <Shield className="w-4 h-4" />,
};

const statusColors: Record<AlertStatus, string> = {
  Active: 'bg-red-500/10 text-red-600',
  Acknowledged: 'bg-amber-500/10 text-amber-600',
  Resolved: 'bg-green-500/10 text-green-600',
};

export default function AdminAlertsPage() {
  const [activeTab, setActiveTab] = useState('active');
  const [viewAlert, setViewAlert] = useState<DummyAlert | null>(null);

  const filteredList = dummyAlerts.filter((a) => {
    if (activeTab === 'all') return true;
    return a.status.toLowerCase() === activeTab;
  });

  const criticalCount = dummyAlerts.filter((a) => a.severity === 'Critical' && a.status !== 'Resolved').length;
  const activeCount = dummyAlerts.filter((a) => a.status === 'Active').length;

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">System Alerts</h1>
          <p className="text-muted-foreground">Monitor system health and critical alerts</p>
        </div>
        {criticalCount > 0 && (
          <Badge variant="destructive" className="animate-pulse">{criticalCount} critical alerts</Badge>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Alerts', value: dummyAlerts.length, icon: <Bell className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Active', value: activeCount, icon: <AlertTriangle className="w-5 h-5 text-red-500" />, bg: 'bg-red-500/10' },
          { label: 'Acknowledged', value: dummyAlerts.filter((a) => a.status === 'Acknowledged').length, icon: <Clock className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Resolved', value: dummyAlerts.filter((a) => a.status === 'Resolved').length, icon: <CheckCircle className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
        ].map((s) => (
          <Card key={s.label} className="border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${s.bg}`}>{s.icon}</div>
              <div><p className="text-xl font-bold">{s.value}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="active">Active ({activeCount})</TabsTrigger>
          <TabsTrigger value="acknowledged">Acknowledged</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
          <TabsTrigger value="all">All ({dummyAlerts.length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-3">
          {filteredList.map((alert) => (
            <Card key={alert.id} className={`${severityColors[alert.severity]}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 mt-0.5">{severityIcons[alert.severity]}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={`${statusColors[alert.status]} border-0 text-[10px]`}>{alert.status}</Badge>
                      <Badge variant="outline" className="text-[10px]">{alert.severity}</Badge>
                    </div>
                    <h3 className="font-semibold text-sm">{alert.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{alert.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">{sourceIcons[alert.source] || <Server className="w-3 h-3" />}{alert.source}</span>
                      <span>Triggered: {alert.triggeredAt.split(' ')[1]}</span>
                      {alert.resolvedAt && <span>Resolved: {alert.resolvedAt.split(' ')[1]}</span>}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0"><MoreHorizontal className="w-4 h-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setViewAlert(alert)}><Eye className="w-4 h-4 mr-2" />View Details</DropdownMenuItem>
                      {alert.status === 'Active' && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem><Clock className="w-4 h-4 mr-2" />Acknowledge</DropdownMenuItem>
                          <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Mark Resolved</DropdownMenuItem>
                        </>
                      )}
                      {alert.status === 'Acknowledged' && (
                        <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Mark Resolved</DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Alert Detail Dialog */}
      <Dialog open={!!viewAlert} onOpenChange={() => setViewAlert(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{viewAlert?.title}</DialogTitle>
            <DialogDescription>{viewAlert?.id}</DialogDescription>
          </DialogHeader>
          {viewAlert && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge className={`${statusColors[viewAlert.status]} border-0`}>{viewAlert.status}</Badge>
                <Badge variant="outline">{viewAlert.severity}</Badge>
              </div>
              <p className="text-sm">{viewAlert.description}</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Source:</span> <span className="font-medium">{viewAlert.source}</span></div>
                <div><span className="text-muted-foreground">Triggered:</span> <span className="font-medium">{viewAlert.triggeredAt}</span></div>
                {viewAlert.resolvedAt && <div className="col-span-2"><span className="text-muted-foreground">Resolved:</span> <span className="font-medium">{viewAlert.resolvedAt}</span></div>}
              </div>
              {viewAlert.status !== 'Resolved' && (
                <DialogFooter>
                  {viewAlert.status === 'Active' && <Button variant="outline"><Clock className="w-4 h-4 mr-2" />Acknowledge</Button>}
                  <Button><CheckCircle className="w-4 h-4 mr-2" />Resolve</Button>
                </DialogFooter>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
