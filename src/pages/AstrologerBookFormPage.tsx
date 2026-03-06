import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Upload, Plus, X, Save, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';

interface Chapter {
  title: string;
  page?: number;
  duration?: number;
}

export default function AstrologerBookFormPage() {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [loading, setLoading] = useState(bookId ? true : false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    category: '',
    type: 'Digital',
    isFree: false,
    price: 0,
    language: 'English',
    publishedYear: new Date().getFullYear(),
    chapters: [] as Chapter[],
  });

  const [newChapter, setNewChapter] = useState({ title: '', page: 0 });

  useEffect(() => {
    if (bookId) {
      const fetchBook = async () => {
        try {
        const res = await fetch(`/api/v1/astrologer/books/${bookId}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (!res.ok) throw new Error('Failed to fetch book');
          const data = await res.json();
          setFormData(data.data);
        } catch (err) {
          console.error('Error fetching book:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchBook();
    }
  }, [bookId, token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const addChapter = () => {
    if (newChapter.title.trim()) {
      setFormData(prev => ({
        ...prev,
        chapters: [...prev.chapters, newChapter],
      }));
      setNewChapter({ title: '', page: 0 });
    }
  };

  const removeChapter = (index: number) => {
    setFormData(prev => ({
      ...prev,
      chapters: prev.chapters.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      setSaving(true);
      const method = bookId ? 'PUT' : 'POST';
      const endpoint = bookId
        ? `/api/v1/astrologer/books/${bookId}`
        : '/api/v1/astrologer/books';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to save book');
      navigate('/astrologer/books');
    } catch (err) {
      console.error('Error saving book:', err);
      alert('Failed to save book');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white p-4 md:p-6 flex items-center justify-center">
        <BookOpen className="w-12 h-12 text-emerald-600 animate-spin" />
      </div>
    );
  }

  const categories = ['Astrology', 'Palmistry', 'Vastu', 'Numerology', 'Tarot', 'Spirituality', 'Wellness'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/astrologer/books')} className="p-2 rounded-lg hover:bg-emerald-100 transition-colors">
            <ArrowLeft className="w-5 h-5 text-emerald-700" />
          </button>
          <div>
            <h1 className="text-3xl font-bold font-display text-emerald-900">
              {bookId ? 'Edit Book' : 'Publish New Book'}
            </h1>
            <p className="text-emerald-600">Share your knowledge with the community</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-2xl border border-emerald-100 p-6 space-y-4">
            <h2 className="text-xl font-bold text-emerald-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Book Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="title"
                placeholder="Book Title"
                value={formData.title}
                onChange={handleChange}
                required
                className="col-span-2 px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
              />

              <input
                type="text"
                name="author"
                placeholder="Author Name"
                value={formData.author}
                onChange={handleChange}
                required
                className="px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
              />

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
              >
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
              >
                <option value="Digital">Digital (PDF)</option>
                <option value="Audio">Audio (MP3)</option>
                <option value="Both">Both</option>
              </select>

              <select
                name="language"
                value={formData.language}
                onChange={handleChange}
                className="px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
              >
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Sanskrit">Sanskrit</option>
              </select>

              <input
                type="number"
                name="publishedYear"
                value={formData.publishedYear}
                onChange={handleChange}
                className="px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
              />
            </div>

            <textarea
              name="description"
              placeholder="Book Description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          {/* Pricing */}
          <div className="bg-white rounded-2xl border border-emerald-100 p-6 space-y-4">
            <h2 className="text-xl font-bold text-emerald-900">Pricing</h2>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="isFree"
                id="isFree"
                checked={formData.isFree}
                onChange={handleChange}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <label htmlFor="isFree" className="text-emerald-700 font-medium cursor-pointer">
                Make this book free
              </label>
            </div>

            {!formData.isFree && (
              <div>
                <label className="block text-sm font-medium text-emerald-700 mb-2">Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="1"
                  step="10"
                  className="w-full px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            )}
          </div>

          {/* Chapters */}
          <div className="bg-white rounded-2xl border border-emerald-100 p-6 space-y-4">
            <h2 className="text-xl font-bold text-emerald-900">Chapters</h2>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Chapter Title"
                value={newChapter.title}
                onChange={(e) => setNewChapter(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
              />
              <input
                type="number"
                placeholder="Starting Page"
                value={newChapter.page}
                onChange={(e) => setNewChapter(prev => ({ ...prev, page: Number(e.target.value) }))}
                className="w-full px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
              />
              <Button
                type="button"
                onClick={addChapter}
                className="w-full bg-emerald-100 hover:bg-emerald-200 text-emerald-700 font-medium gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Chapter
              </Button>
            </div>

            {formData.chapters.length > 0 && (
              <div className="space-y-2 mt-4">
                {formData.chapters.map((chapter, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-emerald-50 px-4 py-3 rounded-lg">
                    <div>
                      <p className="font-medium text-emerald-900">{chapter.title}</p>
                      {chapter.page > 0 && <p className="text-sm text-emerald-600">Page {chapter.page}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeChapter(idx)}
                      className="p-1 rounded hover:bg-red-100 transition-colors"
                    >
                      <X className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* File Upload */}
          <div className="bg-white rounded-2xl border border-emerald-100 p-6 space-y-4">
            <h2 className="text-xl font-bold text-emerald-900">Upload Content</h2>

            <div className="border-2 border-dashed border-emerald-300 rounded-xl p-8 text-center space-y-3 hover:border-emerald-500 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-emerald-500 mx-auto" />
              <div>
                <p className="font-medium text-emerald-900">Drop your {formData.type === 'Audio' ? 'MP3' : 'PDF'} file here</p>
                <p className="text-sm text-emerald-600">or click to select</p>
              </div>
              <input type="file" className="hidden" />
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center gap-3">
            <Button
              type="submit"
              disabled={saving}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white h-12 font-bold gap-2 rounded-xl"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Publishing...' : bookId ? 'Update Book' : 'Publish Book'}
            </Button>
            <Button
              type="button"
              onClick={() => navigate('/astrologer/books')}
              variant="outline"
              className="px-8 h-12 border-emerald-200 text-emerald-700 hover:bg-emerald-50 font-bold rounded-xl"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
