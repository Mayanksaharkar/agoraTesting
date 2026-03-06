import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, BookOpen, Sparkles, ChevronRight, Filter, AudioLines } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  category: string;
  type: string;
  isFree: boolean;
  price?: number;
  rating: number;
  reviewCount: number;
  coverImage?: string;
  isPurchased?: boolean;
}

interface BooksResponse {
  success: boolean;
  data: Book[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export default function UserBooksPage() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const categories = ['Astrology', 'Palmistry', 'Vastu', 'Numerology', 'Tarot', 'Spirituality', 'Wellness'];
  const types = ['Digital', 'Audio', 'Both'];

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '12',
        ...(searchTerm && { search: searchTerm }),
        ...(selectedType && { type: selectedType }),
        ...(selectedCategory && { category: selectedCategory }),
      });

      const res = await fetch(`/api/v1/user/books?${params}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (!res.ok) throw new Error('Failed to fetch books');
      const data: BooksResponse = await res.json();
      setBooks(data.data);
      setTotalPages(data.pagination.pages);
    } catch (err) {
      console.error('Error fetching books:', err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      fetchBooks();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedType, selectedCategory]);

  useEffect(() => {
    fetchBooks();
  }, [page]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold font-display text-emerald-900 flex items-center gap-2">
                <BookOpen className="w-8 h-8 text-emerald-600" />
                Astrology Books & Knowledge
              </h1>
              <p className="text-emerald-600 mt-1">Expand your cosmic wisdom with our curated collection</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-emerald-400" />
            <Input
              placeholder="Search books, authors, topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-11 bg-white border-emerald-200 rounded-xl text-sm"
            />
          </div>

          {/* Filters */}
          <div className="space-y-3">
            {/* Type Filter */}
            <div>
              <p className="text-xs font-semibold uppercase text-emerald-600 mb-2 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Book Type
              </p>
              <div className="flex gap-2 flex-wrap">
                {types.map(type => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(selectedType === type ? null : type)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                      selectedType === type
                        ? 'bg-emerald-600 text-white'
                        : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                    )}
                  >
                    {type === 'Digital' && <BookOpen className="w-3.5 h-3.5 inline mr-1.5" />}
                    {type === 'Audio' && <AudioLines className="w-3.5 h-3.5 inline mr-1.5" />}
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <p className="text-xs font-semibold uppercase text-emerald-600 mb-2">Category</p>
              <div className="flex gap-2 flex-wrap">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                      selectedCategory === cat
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-emerald-200 text-emerald-700 hover:border-emerald-400'
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        <div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-emerald-100 rounded-xl h-64 animate-pulse" />
              ))}
            </div>
          ) : books.length === 0 ? (
            <div className="text-center py-12">
              <Sparkles className="w-12 h-12 text-emerald-300 mx-auto mb-3" />
              <p className="text-emerald-600 text-lg font-medium">No books found</p>
              <p className="text-emerald-500 text-sm">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {books.map(book => (
                <button
                  key={book._id}
                  onClick={() => navigate(`/user/books/${book._id}`)}
                  className="group bg-white rounded-xl overflow-hidden border border-emerald-100 hover:border-emerald-300 hover:shadow-lg transition-all"
                >
                  {/* Cover Placeholder */}
                  <div className="bg-gradient-to-br from-emerald-600 to-emerald-500 h-40 flex items-center justify-center text-white group-hover:shadow-md transition-shadow">
                    <BookOpen className="w-12 h-12 opacity-30" />
                  </div>

                  {/* Info */}
                  <div className="p-4 space-y-2">
                    <h3 className="font-bold text-emerald-900 line-clamp-2 text-sm text-left">{book.title}</h3>
                    <p className="text-[11px] text-emerald-600">{book.author}</p>

                    <div className="flex items-center gap-1 text-xs">
                      <span className="text-yellow-500 font-semibold">★ {(Number(book.rating) || 0).toFixed(1)}</span>
                      <span className="text-emerald-500">({book.reviewCount})</span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-emerald-100">
                      <span className="text-[12px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                        {book.type}
                      </span>
                      <span className="text-sm font-bold text-emerald-900">
                        {book.isFree ? 'Free' : `₹${book.price}`}
                      </span>
                    </div>

                    {book.isPurchased && (
                      <div className="text-[11px] font-semibold text-white bg-emerald-600 rounded px-2 py-1">
                        ✓ In Your Library
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="border-emerald-200"
            >
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={cn(
                    'w-9 h-9 rounded-lg font-medium text-sm',
                    page === p
                      ? 'bg-emerald-600 text-white'
                      : 'border border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
            <Button
              variant="outline"
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              className="border-emerald-200"
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
