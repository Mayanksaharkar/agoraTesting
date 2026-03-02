import { useState } from 'react';
import { Star, User, Calendar, ThumbsUp, ThumbsDown, MessageSquare, Filter } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';

const reviewStats = { average: 4.7, total: 342, five: 210, four: 82, three: 30, two: 12, one: 8 };

const reviews = [
  { id: 1, user: 'Ravi Kumar', rating: 5, date: '2026-02-28', type: 'Audio Call', duration: '22 min', comment: 'Excellent reading! Very accurate predictions about my career. Highly recommended.', helpful: 12 },
  { id: 2, user: 'Priya Mehta', rating: 5, date: '2026-02-27', type: 'Video Call', duration: '30 min', comment: 'Very insightful session. Guru Rajesh explained everything in detail about my kundali.', helpful: 8 },
  { id: 3, user: 'Ankit Singh', rating: 4, date: '2026-02-26', type: 'Chat', duration: '15 min', comment: 'Good guidance on gemstone selection. Could have been more detailed about side effects.', helpful: 5 },
  { id: 4, user: 'Neha Gupta', rating: 3, date: '2026-02-25', type: 'Remedy', duration: '-', comment: 'The remedy response was helpful but took 2 days to receive. Expected faster turnaround.', helpful: 3 },
  { id: 5, user: 'Sanjay Patel', rating: 5, date: '2026-02-24', type: 'Audio Call', duration: '45 min', comment: 'Best astrologer on the platform! His predictions about my promotion came true within a month.', helpful: 22 },
  { id: 6, user: 'Meera Joshi', rating: 4, date: '2026-02-23', type: 'Video Call', duration: '20 min', comment: 'Very professional and knowledgeable. Good Vastu recommendations for our new home.', helpful: 7 },
  { id: 7, user: 'Vikram Rao', rating: 2, date: '2026-02-22', type: 'Chat', duration: '10 min', comment: 'Response was too generic. Expected more personalized advice based on my chart.', helpful: 1 },
  { id: 8, user: 'Pooja Sharma', rating: 5, date: '2026-02-21', type: 'Audio Call', duration: '35 min', comment: 'Amazing session! Very calming voice and accurate predictions. Will definitely consult again.', helpful: 15 },
];

export default function AstrologerReviewsPage() {
  const [tab, setTab] = useState('all');
  const [sort, setSort] = useState('newest');

  const filtered = tab === 'all' ? reviews : reviews.filter((r) => r.rating === Number(tab));
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'newest') return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sort === 'highest') return b.rating - a.rating;
    if (sort === 'lowest') return a.rating - b.rating;
    return b.helpful - a.helpful;
  });

  const renderStars = (rating: number) => (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`w-4 h-4 ${s <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/30'}`} />
      ))}
    </div>
  );

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center">
          <div>
            <h1 className="font-display font-bold text-foreground">Reviews & Ratings</h1>
            <p className="text-xs text-muted-foreground">Feedback from your clients</p>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Rating Summary */}
        <Card>
          <CardContent className="p-6">
            <div className="flex gap-8">
              <div className="text-center min-w-[120px]">
                <p className="text-5xl font-bold">{reviewStats.average}</p>
                <div className="flex justify-center my-2">{renderStars(Math.round(reviewStats.average))}</div>
                <p className="text-sm text-muted-foreground">{reviewStats.total} reviews</p>
              </div>
              <div className="flex-1 space-y-2">
                {[
                  { stars: 5, count: reviewStats.five },
                  { stars: 4, count: reviewStats.four },
                  { stars: 3, count: reviewStats.three },
                  { stars: 2, count: reviewStats.two },
                  { stars: 1, count: reviewStats.one },
                ].map((row) => (
                  <div key={row.stars} className="flex items-center gap-3">
                    <span className="text-sm w-4">{row.stars}</span>
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <Progress value={(row.count / reviewStats.total) * 100} className="h-2 flex-1" />
                    <span className="text-sm text-muted-foreground w-8 text-right">{row.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <div className="flex items-center justify-between">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="5">5 ★</TabsTrigger>
              <TabsTrigger value="4">4 ★</TabsTrigger>
              <TabsTrigger value="3">3 ★</TabsTrigger>
              <TabsTrigger value="2">2 ★</TabsTrigger>
              <TabsTrigger value="1">1 ★</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex gap-2">
            {['newest', 'highest', 'lowest', 'helpful'].map((s) => (
              <Button key={s} size="sm" variant={sort === s ? 'default' : 'outline'} onClick={() => setSort(s)} className="capitalize text-xs">
                {s}
              </Button>
            ))}
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-3">
          {sorted.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                        <User className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{review.user}</p>
                        <div className="flex items-center gap-2">
                          {renderStars(review.rating)}
                          <Badge variant="outline" className="text-[10px] h-4">{review.type}</Badge>
                          {review.duration !== '-' && <span className="text-xs text-muted-foreground">{review.duration}</span>}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm mt-2 ml-11">"{review.comment}"</p>
                    <div className="flex items-center gap-4 mt-2 ml-11">
                      <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" />{review.date}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1"><ThumbsUp className="w-3 h-3" />{review.helpful} found helpful</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
