import { useState } from 'react';
import { Star, Search, Eye, Trash2, MoreHorizontal, ThumbsUp, Flag, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type ReviewStatus = 'Published' | 'Flagged' | 'Hidden';

interface DummyReview {
  id: string;
  userName: string;
  astrologerName: string;
  rating: number;
  comment: string;
  status: ReviewStatus;
  callDuration: string;
  callType: string;
  helpful: number;
  reported: number;
  createdAt: string;
}

const dummyReviews: DummyReview[] = [
  { id: 'RVW001', userName: 'Priya Mehta', astrologerName: 'Pandit Sharma', rating: 5, comment: 'Extremely accurate predictions. Pandit ji knew about my job change before I even mentioned it. Very satisfied with the consultation.', status: 'Published', callDuration: '32 min', callType: 'Audio', helpful: 45, reported: 0, createdAt: '2026-02-28' },
  { id: 'RVW002', userName: 'Rajesh Kumar', astrologerName: 'Jyotishi Devi', rating: 4, comment: 'Good reading. The remedies suggested were practical and easy to follow. Would recommend.', status: 'Published', callDuration: '18 min', callType: 'Chat', helpful: 23, reported: 0, createdAt: '2026-02-27' },
  { id: 'RVW003', userName: 'Anita Desai', astrologerName: 'Dr. Tiwari', rating: 1, comment: 'Terrible experience. He was rude and rushed through the call. Didn\'t even look at my chart properly. Complete waste of money.', status: 'Flagged', callDuration: '8 min', callType: 'Audio', helpful: 2, reported: 12, createdAt: '2026-02-26' },
  { id: 'RVW004', userName: 'Vikram Singh', astrologerName: 'Astro Gupta', rating: 5, comment: 'Best astrologer on the platform. Very detailed analysis with proper explanations. Highly recommended for career-related questions.', status: 'Published', callDuration: '45 min', callType: 'Video', helpful: 67, reported: 0, createdAt: '2026-02-25' },
  { id: 'RVW005', userName: 'Neha Agarwal', astrologerName: 'Rishi Kapoor', rating: 3, comment: 'Average experience. Some predictions were accurate but others felt generic. Could be more personalized.', status: 'Published', callDuration: '22 min', callType: 'Audio', helpful: 8, reported: 1, createdAt: '2026-02-24' },
  { id: 'RVW006', userName: 'Amit Patel', astrologerName: 'Guru Bhandarkar', rating: 2, comment: 'The astrologer tried to sell me expensive gemstones during the consultation. Felt like a sales pitch rather than a reading.', status: 'Flagged', callDuration: '15 min', callType: 'Chat', helpful: 34, reported: 8, createdAt: '2026-02-23' },
  { id: 'RVW007', userName: 'Sunita Rao', astrologerName: 'Pandit Sharma', rating: 5, comment: 'My go-to astrologer. Always provides insightful and accurate readings. This was my 5th consultation and every time it has been excellent.', status: 'Published', callDuration: '40 min', callType: 'Video', helpful: 56, reported: 0, createdAt: '2026-02-22' },
  { id: 'RVW008', userName: 'fake_user_bot', astrologerName: 'Jyotishi Devi', rating: 5, comment: 'BEST BEST BEST!!! Visit www.spam-link.com for free readings!!!', status: 'Hidden', callDuration: '2 min', callType: 'Chat', helpful: 0, reported: 25, createdAt: '2026-02-21' },
];

const statusColors: Record<ReviewStatus, string> = {
  Published: 'bg-green-500/10 text-green-600',
  Flagged: 'bg-red-500/10 text-red-600',
  Hidden: 'bg-gray-500/10 text-gray-600',
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
      ))}
    </div>
  );
}

export default function AdminReviewsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [viewReview, setViewReview] = useState<DummyReview | null>(null);

  const filteredList = dummyReviews.filter((r) => {
    const matchSearch = r.userName.toLowerCase().includes(search.toLowerCase()) || r.astrologerName.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && r.status.toLowerCase() === activeTab;
  });

  const avgRating = (dummyReviews.reduce((s, r) => s + r.rating, 0) / dummyReviews.length).toFixed(1);
  const flaggedCount = dummyReviews.filter((r) => r.status === 'Flagged').length;

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Review Management</h1>
          <p className="text-muted-foreground">Monitor and moderate user reviews</p>
        </div>
        {flaggedCount > 0 && <Badge variant="destructive">{flaggedCount} flagged reviews</Badge>}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Reviews', value: dummyReviews.length, icon: <Star className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Avg Rating', value: avgRating, icon: <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />, bg: 'bg-yellow-500/10' },
          { label: 'Flagged', value: flaggedCount, icon: <Flag className="w-5 h-5 text-red-500" />, bg: 'bg-red-500/10' },
          { label: 'Helpful Votes', value: dummyReviews.reduce((s, r) => s + r.helpful, 0), icon: <ThumbsUp className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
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
        <Input placeholder="Search by user or astrologer..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({dummyReviews.length})</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="flagged">Flagged ({flaggedCount})</TabsTrigger>
          <TabsTrigger value="hidden">Hidden</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4 space-y-3">
          {filteredList.map((review) => (
            <Card key={review.id} className={`border-border/50 ${review.status === 'Flagged' ? 'border-red-500/30' : ''}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <StarRating rating={review.rating} />
                      <Badge className={`${statusColors[review.status]} border-0 text-[10px]`}>{review.status}</Badge>
                      {review.reported > 0 && <Badge variant="destructive" className="text-[10px]">{review.reported} reports</Badge>}
                    </div>
                    <p className="text-sm mt-1 line-clamp-2">{review.comment}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>By <span className="font-medium text-foreground">{review.userName}</span></span>
                      <span>For <span className="font-medium text-foreground">{review.astrologerName}</span></span>
                      <span>{review.callType} · {review.callDuration}</span>
                      <span>{review.createdAt}</span>
                      {review.helpful > 0 && <span><ThumbsUp className="w-3 h-3 inline mr-1" />{review.helpful}</span>}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0"><MoreHorizontal className="w-4 h-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setViewReview(review)}><Eye className="w-4 h-4 mr-2" />View Details</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {review.status === 'Flagged' && (
                        <>
                          <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Approve</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive"><Trash2 className="w-4 h-4 mr-2" />Remove</DropdownMenuItem>
                        </>
                      )}
                      {review.status === 'Published' && (
                        <DropdownMenuItem className="text-red-600"><Flag className="w-4 h-4 mr-2" />Hide Review</DropdownMenuItem>
                      )}
                      {review.status === 'Hidden' && (
                        <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Restore</DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Review Detail Dialog */}
      <Dialog open={!!viewReview} onOpenChange={() => setViewReview(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Review Details</DialogTitle>
            <DialogDescription>{viewReview?.id}</DialogDescription>
          </DialogHeader>
          {viewReview && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <StarRating rating={viewReview.rating} />
                <Badge className={`${statusColors[viewReview.status]} border-0`}>{viewReview.status}</Badge>
              </div>
              <p className="text-sm">{viewReview.comment}</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Reviewer:</span> <span className="font-medium">{viewReview.userName}</span></div>
                <div><span className="text-muted-foreground">Astrologer:</span> <span className="font-medium">{viewReview.astrologerName}</span></div>
                <div><span className="text-muted-foreground">Call Type:</span> <span className="font-medium">{viewReview.callType}</span></div>
                <div><span className="text-muted-foreground">Duration:</span> <span className="font-medium">{viewReview.callDuration}</span></div>
                <div><span className="text-muted-foreground">Helpful Votes:</span> <span className="font-medium">{viewReview.helpful}</span></div>
                <div><span className="text-muted-foreground">Reports:</span> <span className="font-medium">{viewReview.reported}</span></div>
                <div><span className="text-muted-foreground">Date:</span> <span className="font-medium">{viewReview.createdAt}</span></div>
              </div>
              {viewReview.status === 'Flagged' && (
                <div className="flex gap-2 pt-2">
                  <Button className="flex-1" variant="default"><CheckCircle className="w-4 h-4 mr-2" />Approve</Button>
                  <Button className="flex-1" variant="destructive"><Trash2 className="w-4 h-4 mr-2" />Remove</Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
