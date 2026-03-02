import { useState } from 'react';
import { BookOpen, Plus, Search, Eye, Edit, Trash2, MoreHorizontal, Users, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type AdminCourseStatus = 'Published' | 'Draft';

interface DummyAdminCourse {
  id: string;
  title: string;
  description: string;
  category: string;
  status: AdminCourseStatus;
  price: number;
  enrollments: number;
  modules: number;
  lessons: number;
  duration: string;
  createdAt: string;
}

const dummyAdminCourses: DummyAdminCourse[] = [
  { id: 'ACRS001', title: 'Introduction to Astrology', description: 'A beginner-friendly course covering fundamentals of Jyotish Shastra.', category: 'Beginner', status: 'Published', price: 0, enrollments: 1245, modules: 5, lessons: 20, duration: '12 hours', createdAt: '2025-04-01' },
  { id: 'ACRS002', title: 'Planetary Transits & Their Effects', description: 'Deep dive into how planetary transits affect your daily life.', category: 'Intermediate', status: 'Published', price: 1999, enrollments: 542, modules: 4, lessons: 16, duration: '10 hours', createdAt: '2025-06-15' },
  { id: 'ACRS003', title: 'Advanced Kundali Interpretation', description: 'Master the art of reading birth charts with precision.', category: 'Advanced', status: 'Published', price: 4999, enrollments: 198, modules: 6, lessons: 28, duration: '20 hours', createdAt: '2025-08-20' },
  { id: 'ACRS004', title: 'Navagraha — Understanding the Nine Planets', description: 'Comprehensive study of each planet and its significance.', category: 'Intermediate', status: 'Published', price: 2499, enrollments: 378, modules: 3, lessons: 12, duration: '8 hours', createdAt: '2025-10-10' },
  { id: 'ACRS005', title: 'Muhurta — Auspicious Timing', description: 'Learn how to find the perfect time for important events.', category: 'Advanced', status: 'Draft', price: 3999, enrollments: 0, modules: 4, lessons: 15, duration: '11 hours', createdAt: '2026-02-15' },
  { id: 'ACRS006', title: 'Zodiac Signs Deep Dive', description: 'Explore each zodiac sign, its traits, compatibility, and remedies.', category: 'Beginner', status: 'Draft', price: 999, enrollments: 0, modules: 2, lessons: 12, duration: '6 hours', createdAt: '2026-02-28' },
];

export default function AdminAdminCoursesPage() {
  const [search, setSearch] = useState('');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newPrice, setNewPrice] = useState('');

  const filteredList = dummyAdminCourses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Admin Courses</h1>
          <p className="text-muted-foreground">Create and manage admin-owned platform courses</p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}><Plus className="w-4 h-4 mr-2" />Create Course</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Courses', value: dummyAdminCourses.length, icon: <BookOpen className="w-5 h-5 text-blue-500" />, bg: 'bg-blue-500/10' },
          { label: 'Published', value: dummyAdminCourses.filter((c) => c.status === 'Published').length, icon: <Eye className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Total Enrollments', value: dummyAdminCourses.reduce((s, c) => s + c.enrollments, 0), icon: <Users className="w-5 h-5 text-purple-500" />, bg: 'bg-purple-500/10' },
          { label: 'Total Lessons', value: dummyAdminCourses.reduce((s, c) => s + c.lessons, 0), icon: <Clock className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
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
        <Input placeholder="Search admin courses..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredList.map((course) => (
          <Card key={course.id} className="border-border/50 hover:border-primary/30 transition-colors">
            <CardContent className="p-5 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <Badge variant={course.status === 'Published' ? 'default' : 'secondary'} className="text-[10px] mb-2">{course.status}</Badge>
                  <h3 className="font-semibold text-sm">{course.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{course.description}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0"><MoreHorizontal className="w-4 h-4" /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem><Eye className="w-4 h-4 mr-2" />View</DropdownMenuItem>
                    <DropdownMenuItem><Edit className="w-4 h-4 mr-2" />Edit</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive"><Trash2 className="w-4 h-4 mr-2" />Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-muted/50 rounded-md">
                  <p className="text-sm font-bold">{course.modules}</p>
                  <p className="text-[10px] text-muted-foreground">Modules</p>
                </div>
                <div className="p-2 bg-muted/50 rounded-md">
                  <p className="text-sm font-bold">{course.lessons}</p>
                  <p className="text-[10px] text-muted-foreground">Lessons</p>
                </div>
                <div className="p-2 bg-muted/50 rounded-md">
                  <p className="text-sm font-bold">{course.duration}</p>
                  <p className="text-[10px] text-muted-foreground">Duration</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-sm font-semibold">{course.price === 0 ? 'Free' : `₹${course.price.toLocaleString()}`}</span>
                <span className="text-xs text-muted-foreground">{course.enrollments} enrolled</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Admin Course</DialogTitle>
            <DialogDescription>Add a new platform-level course</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Course Title</Label>
              <Input placeholder="Enter course title..." value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Brief description..." value={newDescription} onChange={(e) => setNewDescription(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Price (₹)</Label>
              <Input type="number" placeholder="0 for free" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
            <Button onClick={() => setShowCreateDialog(false)}>Create Course</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
