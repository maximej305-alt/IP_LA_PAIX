import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  Layers 
} from 'lucide-react';
import { GalleryAlbum } from '../../types';
import { dataStore } from '../../services/store';

interface AdminGalleryProps {
  gallery: GalleryAlbum[];
  onUpdateGallery: (albums: GalleryAlbum[]) => void;
}

export const AdminGallery: React.FC<AdminGalleryProps> = ({
  gallery = [],
  onUpdateGallery,
}) => {
  const safeGallery = Array.isArray(gallery) ? gallery : [];
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-2027');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80');
  const [description, setDescription] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newAlbum: GalleryAlbum = {
      id: `album-${Date.now().toString(36)}`,
      title,
      date,
      coverImage,
      description,
      photos: [
        {
          id: `p-${Date.now().toString(36)}-1`,
          url: coverImage,
          caption: title,
        },
      ],
    };

    const updated = [newAlbum, ...safeGallery];
    dataStore.saveGallery(updated);
    onUpdateGallery(updated);

    setShowModal(false);
    setTitle('');
    setDescription('');
  };

  const handleDelete = (id: string) => {
    if (confirm('Supprimer cet album photo ?')) {
      const updated = safeGallery.filter((g) => g.id !== id);
      dataStore.saveGallery(updated);
      onUpdateGallery(updated);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540] flex items-center">
            <ImageIcon className="w-5 h-5 mr-2 text-blue-900" />
            <span>Galerie & Albums Photos</span>
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Albums des travaux pratiques, des semaines techniques et des cérémonies d'excellence.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#0A2540] hover:bg-blue-900 text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 shadow-xs cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Nouvel Album</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {safeGallery.map((album) => (
          <div key={album.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex space-x-4">
            <img
              src={album.coverImage}
              alt={album.title}
              className="w-24 h-24 object-cover rounded-lg bg-slate-100 shrink-0"
            />
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-50 text-amber-900 rounded">
                    {album.date}
                  </span>
                  <button
                    onClick={() => handleDelete(album.id)}
                    className="text-slate-400 hover:text-red-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h4 className="text-xs font-bold text-[#0A2540] line-clamp-2 mt-1">
                  {album.title}
                </h4>
              </div>

              <span className="text-[10px] text-slate-400">
                {album.photos.length} photos dans l'album
              </span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-[#0A2540] mb-4">
              Créer un Album Photo
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Titre de l'Album <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Ateliers Électromécanique 2026"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Période / Date
                </label>
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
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

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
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
                  Créer l'Album
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
