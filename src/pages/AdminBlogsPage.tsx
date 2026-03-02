import { useState } from 'react';
import { Newspaper, Search, Eye, CheckCircle, Ban, MoreHorizontal, Clock, Edit } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type BlogStatus = 'Published' | 'Pending' | 'Rejected' | 'Draft';

interface DummyBlog {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  category: string;
  status: BlogStatus;
  views: number;
  likes: number;
  comments: number;
  createdAt: string;
  excerpt: string;
}

const dummyBlogs: DummyBlog[] = [
  { id: 'BLG001', title: 'Saturn Transit 2026: Complete Guide', author: 'Pandit Sharma', authorRole: 'Astrologer', category: 'Transits', status: 'Published', views: 8420, likes: 342, comments: 56, createdAt: '2026-01-15', excerpt: 'Saturn enters Pisces in March 2026. Here\'s what it means for every zodiac sign...' },
  { id: 'BLG002', title: 'Mercury Retrograde Survival Guide', author: 'Jyotishi Devi', authorRole: 'Astrologer', category: 'Remedies', status: 'Published', views: 5680, likes: 225, comments: 38, createdAt: '2026-02-01', excerpt: 'Three times a year, Mercury appears to move backward. Learn how to navigate...' },
  { id: 'BLG003', title: 'Rahu-Ketu Axis: Deep Analysis', author: 'Dr. Tiwari', authorRole: 'Astrologer', category: 'Planets', status: 'Published', views: 4230, likes: 189, comments: 27, createdAt: '2025-12-20', excerpt: 'The shadow planets Rahu and Ketu play a crucial role in your destiny...' },
  { id: 'BLG004', title: 'Best Gemstones for Each Zodiac Sign', author: 'Rishi Kapoor', authorRole: 'Astrologer', category: 'Gemstones', status: 'Pending', views: 0, likes: 0, comments: 0, createdAt: '2026-02-25', excerpt: 'Choosing the right gemstone can amplify positive planetary energies...' },
  { id: 'BLG005', title: 'Vastu Tips for Home Office', author: 'Astro Gupta', authorRole: 'Astrologer', category: 'Vastu', status: 'Pending', views: 0, likes: 0, comments: 0, createdAt: '2026-02-27', excerpt: 'Working from home? These Vastu adjustments can boost productivity...' },
  { id: 'BLG006', title: 'Why Your Kundali Matters', author: 'Guru Bhandarkar', authorRole: 'Astrologer', category: 'Basics', status: 'Published', views: 12450, likes: 567, comments: 92, createdAt: '2025-08-10', excerpt: 'Your birth chart is a cosmic blueprint. Understanding it can transform your life...' },
  { id: 'BLG007', title: 'Fake Remedies Exposed', author: 'Unknown Author', authorRole: 'User', category: 'Opinion', status: 'Rejected', views: 0, likes: 0, comments: 0, createdAt: '2026-02-15', excerpt: 'Many online astrologers sell fake remedies. Here\'s how to spot them...' },
  { id: 'BLG008', title: 'Navaratri Special Pujas', author: 'Pandit Sharma', authorRole: 'Astrologer', category: 'Festivals', status: 'Draft', views: 0, likes: 0, comments: 0, createdAt: '2026-02-28', excerpt: 'Nine days of divine worship — complete guide to performing each day\'s puja...' },
];

const statusColors: Record<BlogStatus, string> = {
  Published: 'bg-green-500/10 text-green-600',
  Pending: 'bg-amber-500/10 text-amber-600',
  Rejected: 'bg-red-500/10 text-red-600',
  Draft: 'bg-gray-500/10 text-gray-600',
};

export default function AdminBlogsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredList = dummyBlogs.filter((b) => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && b.status.toLowerCase() === activeTab;
  });

  const counts = {
    all: dummyBlogs.length,
    published: dummyBlogs.filter((b) => b.status === 'Published').length,
    pending: dummyBlogs.filter((b) => b.status === 'Pending').length,
  };

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Blog Management</h1>
          <p className="text-muted-foreground">Review and moderate blog content</p>
        </div>
        <Badge variant="destructive">{counts.pending} pending review</Badge>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Blogs', value: counts.all, icon: <Newspaper className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Published', value: counts.published, icon: <CheckCircle className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Pending', value: counts.pending, icon: <Clock className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Total Views', value: dummyBlogs.reduce((s, b) => s + b.views, 0).toLocaleString(), icon: <Eye className="w-5 h-5 text-purple-500" />, bg: 'bg-purple-500/10' },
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
        <Input placeholder="Search blogs..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <div className="space-y-3">
            {filteredList.map((blog) => (
              <Card key={blog.id} className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={`${statusColors[blog.status]} border-0 text-[10px]`}>{blog.status}</Badge>
                        <Badge variant="outline" className="text-[10px]">{blog.category}</Badge>
                      </div>
                      <h3 className="font-semibold text-sm">{blog.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{blog.excerpt}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>By {blog.author} ({blog.authorRole})</span>
                        <span>{blog.createdAt}</span>
                        {blog.views > 0 && <span>{blog.views.toLocaleString()} views</span>}
                        {blog.likes > 0 && <span>{blog.likes} likes</span>}
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0"><MoreHorizontal className="w-4 h-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem><Eye className="w-4 h-4 mr-2" />View Blog</DropdownMenuItem>
                        <DropdownMenuItem><Edit className="w-4 h-4 mr-2" />Edit</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {blog.status === 'Pending' && (
                          <>
                            <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Approve</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Reject</DropdownMenuItem>
                          </>
                        )}
                        {blog.status === 'Published' && (
                          <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Unpublish</DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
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
