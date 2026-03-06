import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Play, MoreVertical, Trash2, Share2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

interface BookPurchase {
  _id: string;
  book: {
    _id: string;
    title: string;
    author: string;
    type: string;
    rating: number;
  };
  purchaseDate: string;
  readingProgress?: {
    currentPage: number;
    percentage: number;
  };
  listeningProgress?: {
    currentTime: number;
    percentage: number;
  };
}

export default function UserMyBooksPage() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [books, setBooks] = useState<BookPurchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'digital' | 'audio'>('all');

  useEffect(() => {
    const fetchMyBooks = async () => {
      if (!token) return;

      try {
        setLoading(true);
        const params = new URLSearchParams({ page: '1', limit: '20' });
        if (filter !== 'all') params.append('type', filter === 'digital' ? 'Digital' : 'Audio');

        const res = await fetch(`/api/v1/user/books/my-books?${params}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error('Failed to fetch books');
        const data = await res.json();
        setBooks(data.data);
      } catch (err) {
        console.error('Error fetching books:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyBooks();
  }, [token, filter]);

  const handleContinueReading = (bookId: string) => {
    navigate(`/user/books/${bookId}/read`);
  };

  const handleRemoveBook = async (purchaseId: string) => {
    if (!window.confirm('Remove this book from your library?')) return;
    // API call would go here
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div>
            <h1 className="text-3xl font-bold font-display text-emerald-900 flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-emerald-600" />
              My Library
            </h1>
            <p className="text-emerald-600 mt-1">Your collection of purchased books and audiobooks</p>
          </div>

          {/* Filters */}
          <div className="flex gap-2 flex-wrap">
            {(['all', 'digital', 'audio'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  filter === f
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                {f === 'all' ? 'All Books' : f === 'digital' ? 'Digital Books' : 'Audiobooks'}
              </button>
            ))}
          </div>
        </div>

        {/* Books List */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-emerald-100 rounded-xl h-24 animate-pulse" />
            ))}
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-emerald-100">
            <Sparkles className="w-12 h-12 text-emerald-300 mx-auto mb-3" />
            <p className="text-emerald-600 text-lg font-medium">No books in your library</p>
            <p className="text-emerald-500 text-sm mt-1">Browse and purchase books to get started</p>
            <Button
              onClick={() => navigate('/user/books')}
              className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              Browse Books
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {books.map(purchase => (
              <div
                key={purchase._id}
                className="bg-white rounded-xl border border-emerald-100 hover:border-emerald-300 hover:shadow-lg transition-all p-4"
              >
                <div className="flex items-start justify-between">
                  {/* Book Info */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-br from-emerald-600 to-emerald-500 rounded-lg p-3 text-white mt-1">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-emerald-900">{purchase.book.title}</h3>
                        <p className="text-sm text-emerald-600">{purchase.book.author}</p>
                        <div className="flex items-center gap-3 mt-2 flex-wrap">
                          <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-2 py-1 rounded">
                            {purchase.book.type}
                          </span>
                          <span className="text-xs text-emerald-500">
                            ⭐ {(Number(purchase.book.rating) || 0).toFixed(1)}
                          </span>
                          <span className="text-xs text-emerald-500">
                            Purchased {new Date(purchase.purchaseDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    {(purchase.readingProgress || purchase.listeningProgress) && (
                      <div className="ml-12 space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-emerald-600 font-medium">
                            {purchase.readingProgress ? 'Reading' : 'Listening'} Progress
                          </span>
                          <span className="text-emerald-900 font-bold">
                            {Math.round(
                              purchase.readingProgress?.percentage || purchase.listeningProgress?.percentage || 0
                            )}%
                          </span>
                        </div>
                        <div className="w-full bg-emerald-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-emerald-600 h-full rounded-full transition-all"
                            style={{
                              width: `${Math.round(
                                purchase.readingProgress?.percentage || purchase.listeningProgress?.percentage || 0
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => handleContinueReading(purchase.book._id)}
                      size="sm"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Read
                    </Button>

                    <div className="relative group">
                      <button className="p-2 rounded-lg hover:bg-emerald-50 transition-colors">
                        <MoreVertical className="w-4 h-4 text-emerald-600" />
                      </button>

                      {/* Dropdown Menu */}
                      <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-emerald-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                        <button className="w-full flex items-center gap-2 px-4 py-2 hover:bg-emerald-50 text-emerald-700 text-sm font-medium rounded-t-lg">
                          <Share2 className="w-4 h-4" />
                          Share
                        </button>
                        <button
                          onClick={() => handleRemoveBook(purchase._id)}
                          className="w-full flex items-center gap-2 px-4 py-2 hover:bg-red-50 text-red-600 text-sm font-medium rounded-b-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
