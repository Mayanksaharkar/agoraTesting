import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Play, Pause, Volume2, SkipBack, SkipForward, X, Bookmark, MessageSquare, Settings, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

interface BookAccess {
  type: 'digital' | 'audio';
  url: string;
  chapters?: Array<{ title: string; url: string }>;
}

export default function UserBookReaderPage() {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [bookAccess, setBookAccess] = useState<BookAccess | null>(null);
  const [loading, setLoading] = useState(true);
  const [isReading, setIsReading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const fetchBookAccess = async () => {
      if (!token) return;

      try {
        const res = await fetch(
          `/api/v1/user/books/${bookId}/access?accessType=digital`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (!res.ok) throw new Error('Failed to fetch book');
        const data = await res.json();
        setBookAccess(data.data);
      } catch (err) {
        console.error('Error fetching book access:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookAccess();
  }, [bookId, token]);

  const updateProgress = async () => {
    if (!token) return;

    try {
      const endpoint = `/api/v1/user/book-purchases/${bookId}/reading-progress`;
      await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentPage,
          percentage: progress,
        }),
      });
    } catch (err) {
      console.error('Error updating progress:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-3">
          <BookOpen className="w-12 h-12 text-emerald-600 mx-auto animate-spin" />
          <p className="text-white font-medium">Loading book...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-emerald-900/30 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/user/my-books')}
            className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Library
          </button>

          <h1 className="text-xl font-bold font-display">Book Reader</h1>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-emerald-900/30 transition-colors">
              <Bookmark className="w-5 h-5 text-emerald-400" />
            </button>
            <button className="p-2 rounded-lg hover:bg-emerald-900/30 transition-colors">
              <MessageSquare className="w-5 h-5 text-emerald-400" />
            </button>
            <button className="p-2 rounded-lg hover:bg-emerald-900/30 transition-colors">
              <Settings className="w-5 h-5 text-emerald-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="max-w-4xl w-full space-y-6">
          {/* Digital Book Reader */}
          <div className="bg-white/5 rounded-2xl border border-emerald-900/30 overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-emerald-900 to-black flex items-center justify-center">
              <div className="text-center space-y-3">
                <BookOpen className="w-16 h-16 text-emerald-500 mx-auto opacity-50" />
                <p className="text-emerald-400 font-medium">Book Preview Area</p>
                <p className="text-white/50 text-sm max-w-xs">
                  PDF or book content viewer would be displayed here
                </p>
              </div>
            </div>
          </div>

          {/* Page/Progress Controls */}
          <div className="space-y-4">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-emerald-400 font-medium text-sm">Reading Progress</span>
                <span className="text-white font-bold">{Math.round(progress)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                onMouseUp={updateProgress}
                className="w-full h-2 bg-emerald-900/30 rounded-full cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Page Input */}
            <div className="flex items-center gap-3">
              <label className="text-white font-medium">Current Page:</label>
              <input
                type="number"
                value={currentPage}
                onChange={(e) => setCurrentPage(Number(e.target.value))}
                onBlur={updateProgress}
                className="bg-emerald-900/30 border border-emerald-900/50 rounded-lg px-3 py-2 text-white w-20 text-center focus:outline-none focus:border-emerald-500"
              />
              <button onClick={updateProgress} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg font-medium text-sm transition-colors">
                Save
              </button>
            </div>
          </div>

          {/* Player Controls (for audio) */}
          {bookAccess?.type === 'audio' && (
            <div className="bg-emerald-900/20 rounded-xl border border-emerald-900/30 p-6 space-y-4">
              <h3 className="text-white font-bold font-display">Audiobook Player</h3>

              <div className="bg-black/50 rounded-lg p-4 space-y-3">
                {/* Play Status */}
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-white font-medium">Now Playing</p>
                    <p className="text-emerald-400 text-sm">Chapter 1: Introduction</p>
                  </div>
                  <span className="text-white/50 text-sm">12:45 / 45:30</span>
                </div>

                {/* Progress Bar */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  defaultValue="28"
                  className="w-full h-2 bg-emerald-900/30 rounded-full cursor-pointer accent-emerald-500"
                />

                {/* Controls */}
                <div className="flex items-center justify-center gap-4">
                  <button className="p-2 rounded-lg hover:bg-emerald-900/30 transition-colors">
                    <SkipBack className="w-5 h-5 text-emerald-400" />
                  </button>
                  <button className="p-4 rounded-full bg-emerald-600 hover:bg-emerald-700 transition-colors">
                    <Play className="w-5 h-5 text-white" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-emerald-900/30 transition-colors">
                    <SkipForward className="w-5 h-5 text-emerald-400" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-emerald-900/30 transition-colors ml-auto">
                    <Volume2 className="w-5 h-5 text-emerald-400" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Notes & Bookmarks */}
          <div className="bg-emerald-900/20 rounded-xl border border-emerald-900/30 p-6 space-y-3">
            <h3 className="text-white font-bold font-display">Quick Notes</h3>
            <textarea
              placeholder="Add notes about this book..."
              className="w-full bg-black/50 border border-emerald-900/50 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-emerald-500 resize-none"
              rows={3}
            />
            <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Save Note</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
