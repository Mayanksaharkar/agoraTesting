import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Plus, Edit2, Trash2, Eye, DollarSign, Users, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

interface AstrologerBook {
  _id: string;
  title: string;
  description: string;
  category: string;
  type: string;
  isFree: boolean;
  price?: number;
  rating: number;
  reviewCount: number;
  purchases: number;
  earnings: number;
  publishedDate: string;
}

export default function AstrologerBooksPage() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [books, setBooks] = useState<AstrologerBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      if (!token) return;

      try {
        const res = await fetch('/api/v1/astrologer/books', {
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

    fetchBooks();
  }, [token]);

  const handleDelete = async (bookId: string) => {
    if (!window.confirm('Delete this book?')) return;

    try {
      const res = await fetch(`/api/v1/astrologer/books/${bookId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to delete book');
      setBooks(books.filter(b => b._id !== bookId));
    } catch (err) {
      console.error('Error deleting book:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-display text-emerald-900 flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-emerald-600" />
              My Books
            </h1>
            <p className="text-emerald-600 mt-1">Manage and publish your knowledge</p>
          </div>

          <Button onClick={() => navigate('/astrologer/books/new')} className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
            <Plus className="w-4 h-4" />
            Publish Book
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-emerald-100 p-4 space-y-1.5">
            <p className="text-emerald-600 text-sm font-medium">Total Books</p>
            <p className="text-3xl font-bold text-emerald-900">{books.length}</p>
          </div>
          <div className="bg-white rounded-xl border border-emerald-100 p-4 space-y-1.5">
            <p className="text-emerald-600 text-sm font-medium">Total Purchases</p>
            <p className="text-3xl font-bold text-emerald-900">{books.reduce((sum, b) => sum + b.purchases, 0)}</p>
          </div>
          <div className="bg-white rounded-xl border border-emerald-100 p-4 space-y-1.5">
            <p className="text-emerald-600 text-sm font-medium">Total Earnings</p>
            <p className="text-3xl font-bold text-emerald-900">₹{books.reduce((sum, b) => sum + b.earnings, 0)}</p>
          </div>
          <div className="bg-white rounded-xl border border-emerald-100 p-4 space-y-1.5">
            <p className="text-emerald-600 text-sm font-medium">Avg. Rating</p>
            <p className="text-3xl font-bold text-emerald-900">
              {books.length > 0 ? (books.reduce((sum, b) => sum + b.rating, 0) / books.length).toFixed(1) : '0'}⭐
            </p>
          </div>
        </div>

        {/* Books List */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-emerald-100 rounded-xl h-24 animate-pulse" />
            ))}
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-emerald-100">
            <Sparkles className="w-12 h-12 text-emerald-300 mx-auto mb-3" />
            <p className="text-emerald-600 text-lg font-medium">No books published yet</p>
            <p className="text-emerald-500 text-sm mt-1">Start sharing your knowledge with the community</p>
            <Button
              onClick={() => navigate('/astrologer/books/new')}
              className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
            >
              <Plus className="w-4 h-4" />
              Create Your First Book
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {books.map(book => (
              <div
                key={book._id}
                className="bg-white rounded-xl border border-emerald-100 hover:border-emerald-300 hover:shadow-lg transition-all p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Book Info */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-lg font-bold text-emerald-900">{book.title}</h3>
                      <p className="text-sm text-emerald-600 mt-1 line-clamp-2">{book.description}</p>
                    </div>

                    <div className="flex items-center gap-4 flex-wrap">
                      <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
                        {book.type}
                      </span>
                      <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                        {book.category}
                      </span>
                      {!book.isFree && (
                        <span className="text-xs font-bold text-white bg-green-600 px-3 py-1 rounded-full">
                          ₹{book.price}
                        </span>
                      )}
                      {book.isFree && (
                        <span className="text-xs font-bold text-white bg-emerald-600 px-3 py-1 rounded-full">
                          FREE
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                        <Eye className="w-4 h-4" />
                        {book.purchases} purchases
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                        <Users className="w-4 h-4" />
                        {book.reviewCount} reviews
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                        🌟 {book.rating.toFixed(1)}
                      </div>
                      {!book.isFree && (
                        <div className="flex items-center gap-1.5 text-green-700 font-bold">
                          <DollarSign className="w-4 h-4" />
                          ₹{book.earnings}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => navigate(`/astrologer/books/${book._id}/edit`)}
                      size="sm"
                      variant="outline"
                      className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleDelete(book._id)}
                      size="sm"
                      variant="outline"
                      className="border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Meta */}
                <div className="text-xs text-emerald-500 mt-3 pt-3 border-t border-emerald-100">
                  Published {new Date(book.publishedDate).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
