import { useState } from 'react';
import { GraduationCap, Search, Eye, CheckCircle, Ban, MoreHorizontal, Clock, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type CourseStatus = 'Published' | 'Pending' | 'Rejected' | 'Draft';

interface DummyCourse {
  id: string;
  title: string;
  astrologer: string;
  category: string;
  status: CourseStatus;
  price: number;
  enrollments: number;
  rating: number;
  lessons: number;
  duration: string;
  createdAt: string;
}

const dummyCourses: DummyCourse[] = [
  { id: 'CRS001', title: 'Complete Vedic Astrology Masterclass', astrologer: 'Pandit Sharma', category: 'Vedic', status: 'Published', price: 4999, enrollments: 342, rating: 4.8, lessons: 24, duration: '18 hours', createdAt: '2025-06-15' },
  { id: 'CRS002', title: 'Tarot Card Reading for Beginners', astrologer: 'Jyotishi Devi', category: 'Tarot', status: 'Published', price: 2499, enrollments: 215, rating: 4.7, lessons: 16, duration: '10 hours', createdAt: '2025-08-20' },
  { id: 'CRS003', title: 'Numerology & Life Path Numbers', astrologer: 'Dr. Tiwari', category: 'Numerology', status: 'Published', price: 3499, enrollments: 178, rating: 4.6, lessons: 20, duration: '14 hours', createdAt: '2025-09-10' },
  { id: 'CRS004', title: 'Palmistry Advanced Techniques', astrologer: 'Meenakshi Iyer', category: 'Palmistry', status: 'Pending', price: 1999, enrollments: 0, rating: 0, lessons: 12, duration: '8 hours', createdAt: '2026-02-20' },
  { id: 'CRS005', title: 'KP Astrology System', astrologer: 'Ravi Shankar', category: 'KP', status: 'Pending', price: 5999, enrollments: 0, rating: 0, lessons: 30, duration: '22 hours', createdAt: '2026-02-25' },
  { id: 'CRS006', title: 'Vastu Shastra for Modern Homes', astrologer: 'Astro Gupta', category: 'Vastu', status: 'Published', price: 3999, enrollments: 134, rating: 4.5, lessons: 18, duration: '12 hours', createdAt: '2025-10-05' },
  { id: 'CRS007', title: 'Lal Kitab Remedies', astrologer: 'Acharya Mishra', category: 'Lal Kitab', status: 'Rejected', price: 2999, enrollments: 0, rating: 0, lessons: 14, duration: '9 hours', createdAt: '2026-01-10' },
  { id: 'CRS008', title: 'Prashna Kundali Decoded', astrologer: 'Guru Bhandarkar', category: 'Vedic', status: 'Draft', price: 4499, enrollments: 0, rating: 0, lessons: 8, duration: '6 hours', createdAt: '2026-02-28' },
];

const statusColors: Record<CourseStatus, string> = {
  Published: 'bg-green-500/10 text-green-600',
  Pending: 'bg-amber-500/10 text-amber-600',
  Rejected: 'bg-red-500/10 text-red-600',
  Draft: 'bg-gray-500/10 text-gray-600',
};

export default function AdminCoursesPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredList = dummyCourses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.astrologer.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && c.status.toLowerCase() === activeTab;
  });

  const counts = {
    all: dummyCourses.length,
    published: dummyCourses.filter((c) => c.status === 'Published').length,
    pending: dummyCourses.filter((c) => c.status === 'Pending').length,
  };

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Course Management</h1>
          <p className="text-muted-foreground">Review and manage astrologer-created courses</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Courses', value: counts.all, icon: <GraduationCap className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Published', value: counts.published, icon: <CheckCircle className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Pending Review', value: counts.pending, icon: <Clock className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Total Enrollments', value: dummyCourses.reduce((s, c) => s + c.enrollments, 0), icon: <Users className="w-5 h-5 text-purple-500" />, bg: 'bg-purple-500/10' },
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
        <Input placeholder="Search courses..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
          <TabsTrigger value="draft">Draft</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Course</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Astrologer</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Category</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Price</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Enrollments</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Rating</th>
                      <th className="text-right p-3 text-xs font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredList.map((course) => (
                      <tr key={course.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="p-3">
                          <p className="text-sm font-medium">{course.title}</p>
                          <p className="text-xs text-muted-foreground">{course.lessons} lessons · {course.duration}</p>
                        </td>
                        <td className="p-3 text-sm">{course.astrologer}</td>
                        <td className="p-3"><Badge variant="outline" className="text-[10px]">{course.category}</Badge></td>
                        <td className="p-3 text-sm font-medium">₹{course.price.toLocaleString()}</td>
                        <td className="p-3 text-sm">{course.enrollments}</td>
                        <td className="p-3"><Badge className={`${statusColors[course.status]} border-0`}>{course.status}</Badge></td>
                        <td className="p-3 text-sm">{course.rating > 0 ? `⭐ ${course.rating}` : '—'}</td>
                        <td className="p-3 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem><Eye className="w-4 h-4 mr-2" />View Course</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {course.status === 'Pending' && (
                                <>
                                  <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Approve</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Reject</DropdownMenuItem>
                                </>
                              )}
                              {course.status === 'Published' && (
                                <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Unpublish</DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
