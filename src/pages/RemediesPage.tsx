import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { remedyApi } from '@/services/remedyApi';
import { Remedy } from '@/types/remedy';
import { Search, Clock, ChevronRight, Star, Sparkles } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const RemediesPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [remedies, setRemedies] = useState<Remedy[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const remediesRes = await remedyApi.getAllRemedies();
      setRemedies(remediesRes.data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load remedies",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredRemedies = remedies.filter(remedy =>
    remedy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    remedy.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    remedy.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const groupedRemedies = groupByCategory(filteredRemedies);

  const handleRemedyClick = (remedyId: string) => {
    navigate(`/user/remedies/${remedyId}`);
  };

  if (loading) {
    return (
      <div className="p-4 md:p-6 space-y-6 max-w-5xl mx-auto">
        <div className="h-8 w-48 bg-emerald-100 rounded animate-pulse" />
        <div className="h-10 bg-emerald-50 rounded-lg animate-pulse" />
        <div className="h-56 bg-emerald-50 rounded-2xl animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-44 bg-emerald-50 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto space-y-6">
      {/* Header + Search */}
      <div>
        <h1 className="text-xl font-bold font-display text-emerald-950 mb-4">Paid Remedies</h1>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-emerald-400" />
          <input
            placeholder="Search remedies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-emerald-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent placeholder:text-emerald-300"
          />
        </div>
      </div>

      {/* Featured Remedy */}
      {remedies.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-emerald-700 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-yellow-500" /> Personalized Remedy of the Day
          </h2>
          <RemedyCardLarge remedy={remedies[0]} onClick={() => handleRemedyClick(remedies[0]._id)} />
        </div>
      )}

      {/* Category Sections */}
      {filteredRemedies.length > 0 ? (
        Object.entries(groupedRemedies).map(([categoryName, remedyList]) => (
          <div key={categoryName}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-emerald-900">
                {getCategoryDisplayName(categoryName)}
              </h2>
              {remedyList.length > 4 && (
                <button className="text-xs text-emerald-600 font-medium hover:text-emerald-700 flex items-center gap-0.5">
                  View All <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {remedyList.slice(0, 4).map((remedy) => (
                <RemedyCardSmall key={remedy._id} remedy={remedy} onClick={() => handleRemedyClick(remedy._id)} />
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-16">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-4">
            <Search className="w-7 h-7 text-emerald-300" />
          </div>
          <h3 className="text-base font-semibold text-emerald-700 mb-1">No remedies found</h3>
          <p className="text-sm text-emerald-400">Try adjusting your search terms</p>
        </div>
      )}
    </div>
  );
};

function groupByCategory(remedies: Remedy[]): Record<string, Remedy[]> {
  const groups: Record<string, Remedy[]> = {};
  remedies.forEach(remedy => {
    if (!groups[remedy.category]) groups[remedy.category] = [];
    groups[remedy.category].push(remedy);
  });

  const categoryOrder = ['VIP E-Pooja', 'Palmistry', 'Career', 'Name Correction', 'Face Reading', 'Problem Solving', 'Remedy Combos'];
  const sortedGroups: Record<string, Remedy[]> = {};
  categoryOrder.forEach(cat => { if (groups[cat]) sortedGroups[cat] = groups[cat]; });
  Object.keys(groups).forEach(cat => { if (!categoryOrder.includes(cat)) sortedGroups[cat] = groups[cat]; });
  return sortedGroups;
}

function getCategoryDisplayName(category: string): string {
  const names: Record<string, string> = {
    'VIP E-Pooja': '🏛️ Paid Remedies',
    'Palmistry': '🤲 Palmistry',
    'Career': '💼 Career',
    'Name Correction': '✍️ Name Correction',
    'Face Reading': '👤 Face Reading',
    'Problem Solving': '🧩 Problem Solving',
    'Remedy Combos': '🎁 Remedy Combos'
  };
  return names[category] || category;
}

const RemedyCardLarge = ({ remedy, onClick }: { remedy: Remedy; onClick: () => void }) => {
  const startPrice = remedy.base_price || 0;
  return (
    <div className="relative cursor-pointer rounded-2xl overflow-hidden h-56 group border border-emerald-100" onClick={onClick}>
      <img
        src={remedy.image || '/placeholder-remedy.jpg'}
        alt={remedy.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/600x300?text=' + encodeURIComponent(remedy.title); }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-emerald-900/30 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <span className="bg-emerald-500 text-white text-[10px] font-medium px-2 py-0.5 rounded-full w-fit mb-2">
          {remedy.category}
        </span>
        <h3 className="text-lg font-bold text-white mb-1 line-clamp-2">{remedy.title}</h3>
        <div className="flex items-center justify-between">
          <span className="text-xs text-emerald-200 flex items-center gap-1">
            <Clock className="w-3 h-3" /> {remedy.duration_minutes} mins
          </span>
          <span className="text-sm font-bold text-yellow-400">₹{startPrice}</span>
        </div>
      </div>
    </div>
  );
};

const RemedyCardSmall = ({ remedy, onClick }: { remedy: Remedy; onClick: () => void }) => {
  const startPrice = remedy.base_price || 0;
  return (
    <div className="relative cursor-pointer rounded-xl overflow-hidden h-44 group border border-emerald-100" onClick={onClick}>
      <img
        src={remedy.image || '/placeholder-remedy.jpg'}
        alt={remedy.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(remedy.title); }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-900/30 to-transparent" />
      <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
        ₹{startPrice}
      </span>
      <div className="absolute bottom-0 left-0 right-0 p-2.5">
        <p className="text-white text-xs font-semibold line-clamp-2">{remedy.title}</p>
      </div>
    </div>
  );
};

export default RemediesPage;