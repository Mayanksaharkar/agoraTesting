import { useState } from 'react';
import { Shield, Search, Eye, CheckCircle, Ban, MoreHorizontal, Flag, MessageSquare, Image, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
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
import { Textarea } from '@/components/ui/textarea';

type ModerationStatus = 'Pending' | 'Approved' | 'Removed';
type ContentType = 'Review' | 'Blog' | 'Product' | 'Profile Image' | 'Chat Message';

interface ModerationItem {
  id: string;
  type: ContentType;
  content: string;
  reportedBy: string;
  reportedUser: string;
  reason: string;
  status: ModerationStatus;
  reports: number;
  createdAt: string;
}

const moderationQueue: ModerationItem[] = [
  { id: 'MOD001', type: 'Review', content: 'This astrologer is a complete fraud! Don\'t waste your money on this scam!!!', reportedBy: 'System Auto-Flag', reportedUser: 'angry_user123', reason: 'Abusive language', status: 'Pending', reports: 5, createdAt: '2026-02-28' },
  { id: 'MOD002', type: 'Blog', content: 'Controversial article claiming scientific proof of astrology with misleading citations...', reportedBy: 'Dr. Tiwari', reportedUser: 'unknown_author', reason: 'Misinformation', status: 'Pending', reports: 3, createdAt: '2026-02-28' },
  { id: 'MOD003', type: 'Product', content: 'Product listing: "100% Guaranteed Career Success Yantra" — Claims guaranteed outcomes', reportedBy: 'System Auto-Flag', reportedUser: 'seller_cosmic_gems', reason: 'False advertising', status: 'Pending', reports: 8, createdAt: '2026-02-27' },
  { id: 'MOD004', type: 'Chat Message', content: 'User sent personal contact details and attempted to arrange offline meeting during consultation.', reportedBy: 'Astro Gupta', reportedUser: 'sneaky_user456', reason: 'Policy violation', status: 'Pending', reports: 1, createdAt: '2026-02-27' },
  { id: 'MOD005', type: 'Profile Image', content: 'Profile image contains inappropriate/explicit content', reportedBy: 'Community Report', reportedUser: 'user_xyz789', reason: 'Inappropriate content', status: 'Pending', reports: 12, createdAt: '2026-02-26' },
  { id: 'MOD006', type: 'Review', content: 'Spam review with links to external website promoting competing service.', reportedBy: 'Pandit Sharma', reportedUser: 'competitor_bot', reason: 'Spam', status: 'Removed', reports: 15, createdAt: '2026-02-25' },
  { id: 'MOD007', type: 'Blog', content: 'Blog post containing plagiarized content from a well-known astrology book.', reportedBy: 'Community Report', reportedUser: 'copycat_writer', reason: 'Copyright violation', status: 'Removed', reports: 4, createdAt: '2026-02-24' },
  { id: 'MOD008', type: 'Product', content: 'Product description claiming healing powers for cancer and other diseases.', reportedBy: 'System Auto-Flag', reportedUser: 'seller_miracle_shop', reason: 'Dangerous claims', status: 'Removed', reports: 20, createdAt: '2026-02-23' },
  { id: 'MOD009', type: 'Review', content: 'Positive review that was verified as genuine after initial flag.', reportedBy: 'Competing Astrologer', reportedUser: 'happy_customer', reason: 'Suspected fake review', status: 'Approved', reports: 1, createdAt: '2026-02-22' },
];

const statusColors: Record<ModerationStatus, string> = {
  Pending: 'bg-amber-500/10 text-amber-600',
  Approved: 'bg-green-500/10 text-green-600',
  Removed: 'bg-red-500/10 text-red-600',
};

const typeIcons: Record<ContentType, JSX.Element> = {
  Review: <MessageSquare className="w-4 h-4" />,
  Blog: <Flag className="w-4 h-4" />,
  Product: <AlertTriangle className="w-4 h-4" />,
  'Profile Image': <Image className="w-4 h-4" />,
  'Chat Message': <MessageSquare className="w-4 h-4" />,
};

export default function AdminModerationPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('pending');
  const [viewItem, setViewItem] = useState<ModerationItem | null>(null);

  const filteredList = moderationQueue.filter((m) => {
    const matchSearch = m.content.toLowerCase().includes(search.toLowerCase()) || m.reportedUser.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && m.status.toLowerCase() === activeTab;
  });

  const pendingCount = moderationQueue.filter((m) => m.status === 'Pending').length;

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Content Moderation</h1>
          <p className="text-muted-foreground">Review and moderate reported content</p>
        </div>
        <Badge variant="destructive">{pendingCount} items need review</Badge>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Queue', value: moderationQueue.length, icon: <Shield className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Pending', value: pendingCount, icon: <AlertTriangle className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Removed', value: moderationQueue.filter((m) => m.status === 'Removed').length, icon: <Ban className="w-5 h-5 text-red-500" />, bg: 'bg-red-500/10' },
          { label: 'Approved', value: moderationQueue.filter((m) => m.status === 'Approved').length, icon: <CheckCircle className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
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
        <Input placeholder="Search content..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="pending">Pending ({pendingCount})</TabsTrigger>
          <TabsTrigger value="all">All ({moderationQueue.length})</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="removed">Removed</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-3">
          {filteredList.map((item) => (
            <Card key={item.id} className={`border-border/50 ${item.status === 'Pending' ? 'border-amber-500/30' : ''}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${item.status === 'Pending' ? 'bg-amber-500/10 text-amber-600' : 'bg-muted text-muted-foreground'}`}>
                    {typeIcons[item.type]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={`${statusColors[item.status]} border-0 text-[10px]`}>{item.status}</Badge>
                      <Badge variant="outline" className="text-[10px]">{item.type}</Badge>
                      <Badge variant="destructive" className="text-[10px]">{item.reports} reports</Badge>
                    </div>
                    <p className="text-sm line-clamp-2">{item.content}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>User: <span className="font-medium text-foreground">{item.reportedUser}</span></span>
                      <span>Reason: <span className="font-medium text-foreground">{item.reason}</span></span>
                      <span>By: {item.reportedBy}</span>
                      <span>{item.createdAt}</span>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0"><MoreHorizontal className="w-4 h-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setViewItem(item)}><Eye className="w-4 h-4 mr-2" />Review</DropdownMenuItem>
                      {item.status === 'Pending' && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Approve Content</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Remove Content</DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Review Dialog */}
      <Dialog open={!!viewItem} onOpenChange={() => setViewItem(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Review Content</DialogTitle>
            <DialogDescription>{viewItem?.id}</DialogDescription>
          </DialogHeader>
          {viewItem && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge className={`${statusColors[viewItem.status]} border-0`}>{viewItem.status}</Badge>
                <Badge variant="outline">{viewItem.type}</Badge>
                <Badge variant="destructive">{viewItem.reports} reports</Badge>
              </div>
              <Card className="bg-muted/50">
                <CardContent className="p-3">
                  <p className="text-sm">{viewItem.content}</p>
                </CardContent>
              </Card>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Reported User:</span> <span className="font-medium">{viewItem.reportedUser}</span></div>
                <div><span className="text-muted-foreground">Reported By:</span> <span className="font-medium">{viewItem.reportedBy}</span></div>
                <div><span className="text-muted-foreground">Reason:</span> <span className="font-medium">{viewItem.reason}</span></div>
                <div><span className="text-muted-foreground">Date:</span> <span className="font-medium">{viewItem.createdAt}</span></div>
              </div>
              <div>
                <label className="text-sm font-medium">Moderator Notes</label>
                <Textarea placeholder="Add notes about your decision..." className="mt-1" rows={3} />
              </div>
              {viewItem.status === 'Pending' && (
                <DialogFooter>
                  <Button variant="default" className="flex-1"><CheckCircle className="w-4 h-4 mr-2" />Approve</Button>
                  <Button variant="destructive" className="flex-1"><Ban className="w-4 h-4 mr-2" />Remove</Button>
                </DialogFooter>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
