import { useEffect, useState } from 'react';
import { userApi } from '@/services/api';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { Search, Clock, User, ArrowRight, BookOpen } from 'lucide-react';

const categories = ['All', 'Astrology', 'Horoscope', 'Vastu', 'Numerology', 'Tarot', 'Remedies'];

export default function UserBlogsPage() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const load = async () => {
    setLoading(true);
    try {
      const res = await userApi.getBlogs({ search, page: 1, limit: 20 });
      const data = 'data' in res ? (res as any).data : res;
      const list = Array.isArray((data as any)?.data)
        ? (data as any).data
        : Array.isArray(data)
        ? (data as any)
        : [];
      setItems(list);
    } catch (e: any) {
      toast({ title: 'Failed to load blogs', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold font-display text-emerald-950">Blogs & Articles</h1>
        <p className="text-emerald-600 text-sm mt-1">Explore astrology wisdom and cosmic insights</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-4 h-4 text-emerald-500" />
        <Input
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load()}
          className="pl-10 bg-white border-emerald-200 focus:border-emerald-400 h-10"
        />
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeCategory === cat
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="rounded-xl border border-emerald-100 overflow-hidden">
              <div className="h-40 animate-shimmer" />
              <div className="p-4 space-y-2">
                <div className="h-4 w-3/4 animate-shimmer rounded" />
                <div className="h-3 w-1/2 animate-shimmer rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((b, idx) => (
            <div
              key={b._id}
              className="rounded-xl border border-emerald-100 bg-white overflow-hidden hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group"
              onClick={() => navigate(`/user/blogs/${b._id}`)}
            >
              {/* Image placeholder */}
              <div className="h-40 bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center">
                <BookOpen className="w-10 h-10 text-emerald-300" />
              </div>
              <div className="p-4">
                {b.category && (
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {b.category}
                  </span>
                )}
                <h3 className="font-semibold text-emerald-900 mt-2 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                  {b.title}
                </h3>
                <p className="text-sm text-emerald-600 mt-1 line-clamp-2">
                  {b.excerpt || b.content?.substring(0, 100) || 'Click to read more...'}
                </p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-emerald-50">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-500">
                    <User className="w-3 h-3" />
                    <span>{b.author?.personalDetails?.name || 'Ek Bhavishya'}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-emerald-500">
                    <Clock className="w-3 h-3" />
                    <span>5 min read</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <BookOpen className="w-16 h-16 text-emerald-200 mx-auto mb-4" />
          <p className="text-emerald-700 font-medium">No blogs found</p>
          <p className="text-emerald-500 text-sm mt-1">Try a different search term</p>
        </div>
      )}
    </div>
  );
}
