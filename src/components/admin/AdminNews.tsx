import React, { useState } from 'react';
import { 
  BookOpen, 
  Plus, 
  Trash2, 
  Eye, 
  Calendar, 
  User, 
  Tag,
  CheckCircle2
} from 'lucide-react';
import { NewsItem } from '../../types';
import { dataStore } from '../../services/store';

interface AdminNewsProps {
  news: NewsItem[];
  onUpdateNews: (news: NewsItem[]) => void;
}

export const AdminNews: React.FC<AdminNewsProps> = ({
  news = [],
  onUpdateNews,
}) => {
  const safeNews = Array.isArray(news) ? news : [];
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Académique');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newArticle: NewsItem = {
      id: `news-${Date.now().toString(36)}`,
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50),
      category,
      summary: summary || title,
      content,
      coverImage,
      author: 'Direction des Études IPP',
      authorRole: 'Direction Pédagogique',
      publishedAt: new Date().toISOString(),
      status: 'published',
      views: 12,
    };

    const updated = [newArticle, ...safeNews];
    dataStore.saveNews(updated);
    onUpdateNews(updated);

    setShowModal(false);
    setTitle('');
    setSummary('');
    setContent('');
  };

  const handleDelete = (id: string) => {
    if (confirm('Supprimer cet article ?')) {
      const updated = safeNews.filter((n) => n.id !== id);
      dataStore.saveNews(updated);
      onUpdateNews(updated);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540] flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-blue-900" />
            <span>Articles d'Actualité & Rayonnement</span>
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Rédigez et publiez les reportages, ateliers techniques et événements de l'institut.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#0A2540] hover:bg-blue-900 text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 shadow-xs cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Nouvel Article</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {safeNews.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex space-x-4">
            <img
              src={item.coverImage}
              alt={item.title}
              className="w-24 h-24 object-cover rounded-lg bg-slate-100 shrink-0"
            />
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-50 text-blue-900 rounded">
                    {item.category}
                  </span>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-slate-400 hover:text-red-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h4 className="text-xs font-bold text-[#0A2540] line-clamp-2 mt-1">
                  {item.title}
                </h4>
              </div>

              <span className="text-[10px] text-slate-400">
                {new Date(item.publishedAt).toLocaleDateString('fr-FR')} • {item.views} vues
              </span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-[#0A2540] mb-4">
              Rédiger un Article d'Actualité
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Titre de l'Article <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Installation du nouveau banc d'essai électromécanique"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Catégorie
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  >
                    <option value="Académique">Académique</option>
                    <option value="Technique">Technique / Ateliers</option>
                    <option value="Vie Scolaire">Vie Scolaire</option>
                    <option value="Événements">Événements</option>
                    <option value="Partenariats">Partenariats</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    URL de l'image de couverture
                  </label>
                  <input
                    type="url"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Résumé introductif (Chapô)
                </label>
                <input
                  type="text"
                  placeholder="Bref résumé en une phrase..."
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Contenu complet de l'article <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Rédigez les détails de l'article..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-200"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0A2540] text-white rounded-lg text-xs font-bold hover:bg-blue-900 transition-colors"
                >
                  Publier l'Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
