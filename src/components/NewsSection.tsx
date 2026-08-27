import React, { useState } from 'react';
import { 
  BookOpen, 
  Calendar, 
  User, 
  Eye, 
  ChevronRight, 
  Tag, 
  Search, 
  Filter,
  Share2,
  X
} from 'lucide-react';
import { NewsItem } from '../types';

interface NewsSectionProps {
  news: NewsItem[];
}

export const NewsSection: React.FC<NewsSectionProps> = ({ news }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);

  const publishedNews = news.filter((n) => n.status === 'published');

  const categories = ['ALL', 'Académique', 'Technique', 'Vie Scolaire', 'Événements', 'Partenariats'];

  const filteredNews = publishedNews.filter((n) => {
    if (selectedCategory !== 'ALL' && n.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <section id="actualites" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-1.5">
              <BookOpen className="w-4 h-4 text-[#F27D26]" />
              <span>Vie Académique & Rayonnement</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A365D]">
              Actualités & Vie de l'Institut
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Suivez les projets des élèves, les partenariats d'entreprises et les grandes étapes de l'année.
            </p>
          </div>

          {/* Search bar */}
          <div className="w-full md:w-72 relative">
            <input
              type="text"
              placeholder="Rechercher une actualité..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded pl-9 pr-3 py-2 text-xs font-medium text-slate-800 focus:border-[#F27D26] focus:outline-none placeholder:text-slate-400"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Category filter tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1A365D] text-white shadow-2xs'
                  : 'bg-[#F8FAFC] text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat === 'ALL' ? 'Toutes les actualités' : cat}
            </button>
          ))}
        </div>

        {/* News Grid */}
        {filteredNews.length === 0 ? (
          <div className="p-8 text-center bg-[#F8FAFC] rounded-lg border border-slate-200">
            <p className="text-sm font-semibold text-slate-600">Aucune actualité trouvée pour ces critères.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((item) => (
              <div
                key={item.id}
                id={`article-card-${item.id}`}
                className="bg-white rounded-lg border border-slate-200 shadow-2xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Cover Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 bg-[#1A365D]/90 backdrop-blur-xs text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded">
                      {item.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <div className="flex items-center space-x-3 text-[11px] text-slate-400 mb-2.5">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(item.publishedAt).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span>•</span>
                      <span className="flex items-center">
                        <User className="w-3 h-3 mr-1" />
                        {item.author}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#1A365D] group-hover:text-[#F27D26] transition-colors line-clamp-2 leading-snug mb-2">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center text-[11px]">
                    <Eye className="w-3.5 h-3.5 mr-1" />
                    {item.views} vues
                  </span>

                  <button
                    onClick={() => setActiveArticle(item)}
                    className="text-[#1A365D] hover:text-[#F27D26] font-bold flex items-center group cursor-pointer transition-colors"
                  >
                    <span>Lire l'article</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="relative h-60 w-full bg-slate-100">
              <img
                src={activeArticle.coverImage}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-3 right-3 p-2 bg-slate-900/70 hover:bg-slate-900 text-white rounded-full transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3 left-4 bg-[#F27D26] text-white text-xs font-bold px-3 py-1 rounded">
                {activeArticle.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center space-x-3 text-xs text-slate-400 mb-3">
                <span>Par {activeArticle.author} ({activeArticle.authorRole})</span>
                <span>•</span>
                <span>
                  {new Date(activeArticle.publishedAt).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-[#1A365D] mb-4 leading-snug">
                {activeArticle.title}
              </h2>

              <p className="text-sm font-semibold text-slate-700 mb-4 bg-[#F8FAFC] p-3 rounded border-l-4 border-[#1A365D]">
                {activeArticle.summary}
              </p>

              <div className="text-sm text-slate-700 leading-relaxed space-y-3 whitespace-pre-line">
                {activeArticle.content}
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-400">Institut Polytechnique LA PAIX — Actualités Officielles</span>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2 bg-[#1A365D] text-white rounded text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
