import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Calendar, 
  ChevronRight, 
  X, 
  ZoomIn, 
  Sparkles,
  Layers
} from 'lucide-react';
import { GalleryAlbum, GalleryPhoto } from '../types';

interface GallerySectionProps {
  gallery: GalleryAlbum[];
}

export const GallerySection: React.FC<GallerySectionProps> = ({ gallery }) => {
  const [activeAlbum, setActiveAlbum] = useState<GalleryAlbum | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <section id="galerie" className="py-16 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-1.5">
            <ImageIcon className="w-4 h-4 text-[#F27D26]" />
            <span>Mémoire & Vie en Images</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A365D]">
            Galerie Photos des Événements
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Retour en images sur les journées portes ouvertes, les ateliers pratiques et les cérémonies d'excellence.
          </p>
        </div>

        {/* Albums Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {gallery.map((album) => (
            <div
              key={album.id}
              onClick={() => setActiveAlbum(album)}
              id={`album-card-${album.id}`}
              className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 group cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-64 w-full overflow-hidden bg-slate-200">
                <img
                  src={album.coverImage}
                  alt={album.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-[#F27D26] text-white text-[10px] font-black uppercase mb-1.5">
                    {album.date}
                  </span>
                  <h3 className="text-lg font-bold leading-snug drop-shadow-xs">
                    {album.title}
                  </h3>
                </div>
              </div>

              <div className="p-5 flex items-center justify-between">
                <p className="text-xs text-slate-600 line-clamp-1 flex-1 pr-3">
                  {album.description}
                </p>
                <span className="px-2.5 py-1 bg-[#F8FAFC] text-slate-800 text-xs font-bold rounded border border-slate-200 shrink-0 flex items-center">
                  <Layers className="w-3 h-3 mr-1 text-[#1A365D]" />
                  {album.photos.length} photos
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Album Photos Modal */}
      {activeAlbum && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
              <div>
                <span className="text-xs font-bold text-[#F27D26] uppercase tracking-widest">{activeAlbum.date}</span>
                <h3 className="text-xl font-bold text-[#1A365D]">{activeAlbum.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{activeAlbum.description}</p>
              </div>
              <button
                onClick={() => setActiveAlbum(null)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {activeAlbum.photos.map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo)}
                  className="group relative h-48 rounded overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer"
                >
                  <img
                    src={photo.url}
                    alt={photo.caption || activeAlbum.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white p-3 text-center">
                    <ZoomIn className="w-6 h-6 mb-1" />
                  </div>
                  {photo.caption && (
                    <div className="absolute bottom-0 inset-x-0 bg-slate-900/80 p-1.5 text-[10px] text-white truncate px-2">
                      {photo.caption}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Single Photo Lightbox */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-60 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedPhoto(null)}>
          <div className="relative max-w-4xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.caption || 'Agrandissement'}
              className="max-h-[80vh] w-auto mx-auto rounded shadow-2xl object-contain"
            />
            {selectedPhoto.caption && (
              <p className="text-white text-xs sm:text-sm font-medium mt-3 bg-slate-900/80 py-1 px-4 rounded inline-block">
                {selectedPhoto.caption}
              </p>
            )}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-10 right-0 text-white hover:text-[#F27D26] p-2 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
