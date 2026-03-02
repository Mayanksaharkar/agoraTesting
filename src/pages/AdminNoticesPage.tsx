import { useState } from 'react';
import { Bell, Plus, Search, Edit, Trash2, Eye, MoreHorizontal, Clock, Send, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type NoticeStatus = 'Active' | 'Scheduled' | 'Expired' | 'Draft';
type NoticeTarget = 'All' | 'Users' | 'Astrologers' | 'Sellers';

interface DummyNotice {
  id: string;
  title: string;
  message: string;
  target: NoticeTarget;
  status: NoticeStatus;
  priority: 'High' | 'Medium' | 'Low';
  createdAt: string;
  expiresAt: string;
  readCount: number;
  totalRecipients: number;
}

const dummyNotices: DummyNotice[] = [
  { id: 'NTC001', title: 'Platform Maintenance Scheduled', message: 'The platform will undergo maintenance on March 5th from 2:00 AM to 6:00 AM IST. All services will be temporarily unavailable.', target: 'All', status: 'Active', priority: 'High', createdAt: '2026-02-28', expiresAt: '2026-03-06', readCount: 8456, totalRecipients: 12800 },
  { id: 'NTC002', title: 'New Commission Structure', message: 'Starting March 15th, the commission structure for consultations will be updated. Please review the new terms in your dashboard.', target: 'Astrologers', status: 'Scheduled', priority: 'High', createdAt: '2026-02-27', expiresAt: '2026-04-15', readCount: 0, totalRecipients: 342 },
  { id: 'NTC003', title: 'Seller KYC Deadline Extended', message: 'The deadline for completing KYC verification has been extended to March 30th, 2026. Please submit your documents.', target: 'Sellers', status: 'Active', priority: 'Medium', createdAt: '2026-02-20', expiresAt: '2026-03-30', readCount: 67, totalRecipients: 89 },
  { id: 'NTC004', title: 'New Astrology Courses Available', message: 'Explore our latest collection of astrology courses covering Vedic, KP, and Nadi techniques. Limited time discounts!', target: 'Users', status: 'Active', priority: 'Low', createdAt: '2026-02-15', expiresAt: '2026-03-15', readCount: 5230, totalRecipients: 12458 },
  { id: 'NTC005', title: 'Festival Offer: 20% Off Consultations', message: 'Celebrate Holi with special discounts. Get 20% off on all consultations from March 10-14.', target: 'Users', status: 'Scheduled', priority: 'Medium', createdAt: '2026-02-25', expiresAt: '2026-03-14', readCount: 0, totalRecipients: 12458 },
  { id: 'NTC006', title: 'Wallet Withdrawal Policy Update', message: 'Effective immediately, the minimum withdrawal amount has been reduced to ₹100. Processing time remains 2-3 business days.', target: 'Astrologers', status: 'Expired', priority: 'Medium', createdAt: '2025-12-01', expiresAt: '2026-01-31', readCount: 298, totalRecipients: 342 },
  { id: 'NTC007', title: 'Annual Platform Report 2025', message: 'Our annual report is now available. Check key statistics, growth metrics, and achievements from the past year.', target: 'All', status: 'Expired', priority: 'Low', createdAt: '2026-01-10', expiresAt: '2026-02-10', readCount: 4320, totalRecipients: 12800 },
  { id: 'NTC008', title: 'GST Filing Reminder', message: 'Quarterly GST filing for Q4 2025 is due. Ensure your invoices are updated in the seller portal.', target: 'Sellers', status: 'Draft', priority: 'Medium', createdAt: '2026-02-28', expiresAt: '2026-03-31', readCount: 0, totalRecipients: 89 },
];

const statusColors: Record<NoticeStatus, string> = {
  Active: 'bg-green-500/10 text-green-600',
  Scheduled: 'bg-blue-500/10 text-blue-600',
  Expired: 'bg-gray-500/10 text-gray-600',
  Draft: 'bg-amber-500/10 text-amber-600',
};
const priorityColors: Record<string, string> = { High: 'text-red-600', Medium: 'text-amber-600', Low: 'text-gray-600' };
const targetColors: Record<NoticeTarget, string> = {
  All: 'bg-purple-500/10 text-purple-600',
  Users: 'bg-blue-500/10 text-blue-600',
  Astrologers: 'bg-orange-500/10 text-orange-600',
  Sellers: 'bg-green-500/10 text-green-600',
};

export default function AdminNoticesPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [createOpen, setCreateOpen] = useState(false);
  const [viewNotice, setViewNotice] = useState<DummyNotice | null>(null);

  const filteredList = dummyNotices.filter((n) => {
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && n.status.toLowerCase() === activeTab;
  });

  const activeCount = dummyNotices.filter((n) => n.status === 'Active').length;
  const scheduledCount = dummyNotices.filter((n) => n.status === 'Scheduled').length;

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Notice Management</h1>
          <p className="text-muted-foreground">Create and manage platform notices & announcements</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}><Plus className="w-4 h-4 mr-2" />Create Notice</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Notices', value: dummyNotices.length, icon: <Bell className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Active', value: activeCount, icon: <Send className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Scheduled', value: scheduledCount, icon: <Clock className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Total Reach', value: '12.8K', icon: <Users className="w-5 h-5 text-purple-500" />, bg: 'bg-purple-500/10' },
        ].map((s) => (
          <Card key={s.label} className="border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${s.bg}`}>{s.icon}</div>
              <div><p className="text-xl font-bold">{s.value}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search notices..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({dummyNotices.length})</TabsTrigger>
          <TabsTrigger value="active">Active ({activeCount})</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled ({scheduledCount})</TabsTrigger>
          <TabsTrigger value="expired">Expired</TabsTrigger>
          <TabsTrigger value="draft">Draft</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-3">
          {filteredList.map((notice) => (
            <Card key={notice.id} className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={`${statusColors[notice.status]} border-0 text-[10px]`}>{notice.status}</Badge>
                      <Badge className={`${targetColors[notice.target]} border-0 text-[10px]`}>{notice.target}</Badge>
                      <span className={`text-[10px] font-medium ${priorityColors[notice.priority]}`}>{notice.priority} Priority</span>
                    </div>
                    <h3 className="font-semibold text-sm">{notice.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{notice.message}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>Created: {notice.createdAt}</span>
                      <span>Expires: {notice.expiresAt}</span>
                      {notice.readCount > 0 && <span>{notice.readCount.toLocaleString()} / {notice.totalRecipients.toLocaleString()} read</span>}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0"><MoreHorizontal className="w-4 h-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setViewNotice(notice)}><Eye className="w-4 h-4 mr-2" />View Details</DropdownMenuItem>
                      <DropdownMenuItem><Edit className="w-4 h-4 mr-2" />Edit</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {notice.status === 'Draft' && <DropdownMenuItem className="text-green-600"><Send className="w-4 h-4 mr-2" />Publish</DropdownMenuItem>}
                      <DropdownMenuItem className="text-destructive"><Trash2 className="w-4 h-4 mr-2" />Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* View Notice Dialog */}
      <Dialog open={!!viewNotice} onOpenChange={() => setViewNotice(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Notice Details</DialogTitle>
            <DialogDescription>{viewNotice?.id}</DialogDescription>
          </DialogHeader>
          {viewNotice && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge className={`${statusColors[viewNotice.status]} border-0`}>{viewNotice.status}</Badge>
                <Badge className={`${targetColors[viewNotice.target]} border-0`}>Target: {viewNotice.target}</Badge>
                <span className={`text-xs font-medium ${priorityColors[viewNotice.priority]}`}>{viewNotice.priority}</span>
              </div>
              <div>
                <h3 className="font-semibold">{viewNotice.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{viewNotice.message}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Created:</span> <span className="font-medium">{viewNotice.createdAt}</span></div>
                <div><span className="text-muted-foreground">Expires:</span> <span className="font-medium">{viewNotice.expiresAt}</span></div>
                <div><span className="text-muted-foreground">Read:</span> <span className="font-medium">{viewNotice.readCount.toLocaleString()}</span></div>
                <div><span className="text-muted-foreground">Recipients:</span> <span className="font-medium">{viewNotice.totalRecipients.toLocaleString()}</span></div>
              </div>
              {viewNotice.totalRecipients > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Read Rate</p>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${(viewNotice.readCount / viewNotice.totalRecipients) * 100}%` }} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{Math.round((viewNotice.readCount / viewNotice.totalRecipients) * 100)}%</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Notice Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create Notice</DialogTitle>
            <DialogDescription>Create a new platform notice or announcement</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div><Label>Title</Label><Input placeholder="Notice title" /></div>
            <div><Label>Message</Label><Textarea placeholder="Write notice message..." rows={4} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Target Audience</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Users</SelectItem>
                    <SelectItem value="Users">Users Only</SelectItem>
                    <SelectItem value="Astrologers">Astrologers Only</SelectItem>
                    <SelectItem value="Sellers">Sellers Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Priority</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div><Label>Expiry Date</Label><Input type="date" /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Save as Draft</Button>
            <Button onClick={() => setCreateOpen(false)}>Publish Now</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
