import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  FileSpreadsheet, 
  FileCheck, 
  Calendar, 
  FolderArchive, 
  Search, 
  CheckCircle2, 
  ShieldCheck,
  Eye
} from 'lucide-react';
import { SchoolDocument, DocumentCategory } from '../types';

interface DocumentsSectionProps {
  documents: SchoolDocument[];
}

export const DocumentsSection: React.FC<DocumentsSectionProps> = ({ documents }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeDocs = documents.filter((d) => !d.isArchived);

  const filteredDocs = activeDocs.filter((doc) => {
    if (selectedCategory !== 'ALL' && doc.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return doc.title.toLowerCase().includes(q) || doc.description.toLowerCase().includes(q);
    }
    return true;
  });

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'xlsx':
        return <FileSpreadsheet className="w-5 h-5 text-emerald-600" />;
      case 'docx':
        return <FileText className="w-5 h-5 text-blue-600" />;
      default:
        return <FileText className="w-5 h-5 text-red-600" />;
    }
  };

  const handleDownload = (doc: SchoolDocument) => {
    // Generate dummy downloadable file or trigger alert
    const blob = new Blob([`Institut Polytechnique LA PAIX\nDocument Officiel : ${doc.title}\nCatégorie : ${doc.category}\nDate : ${doc.uploadedAt}\n\n${doc.description}`], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title.replace(/\s+/g, '_')}.${doc.fileFormat}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    doc.downloadsCount += 1;
  };

  return (
    <section id="documents" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-1.5">
              <FolderArchive className="w-4 h-4 text-[#F27D26]" />
              <span>Espace Téléchargement Administratif</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A365D]">
              Documents & Ressources Officielles
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Règlements intérieurs, calendriers scolaires, programmes d'ateliers et formulaires d'inscription.
            </p>
          </div>

          {/* Search bar */}
          <div className="w-full md:w-72 relative">
            <input
              type="text"
              placeholder="Rechercher un document..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded pl-9 pr-3 py-2 text-xs font-medium text-slate-800 focus:border-[#F27D26] focus:outline-none placeholder:text-slate-400"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {[
            { id: 'ALL', label: 'Tous les documents' },
            { id: 'reglements', label: 'Règlements & Textes' },
            { id: 'calendriers', label: 'Calendriers' },
            { id: 'programmes', label: 'Programmes Pédagogiques' },
            { id: 'formulaires', label: 'Formulaires & Fiches' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-3.5 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-[#1A365D] text-white shadow-2xs'
                  : 'bg-[#F8FAFC] text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              id={`doc-card-${doc.id}`}
              className="bg-white rounded-lg border border-slate-200 p-5 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded bg-[#F8FAFC] flex items-center justify-center shrink-0 border border-slate-200">
                  {getFormatIcon(doc.fileFormat)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-extrabold uppercase rounded">
                      {doc.fileFormat.toUpperCase()}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {doc.fileSize}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#1A365D] leading-snug mb-1">
                    {doc.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {doc.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="text-[11px]">
                  Ajouté le {doc.uploadedAt} • {doc.downloadsCount} téléchargements
                </span>

                <button
                  onClick={() => handleDownload(doc)}
                  className="px-3 py-1.5 rounded bg-[#1A365D] hover:bg-slate-800 text-white font-bold flex items-center space-x-1.5 transition-colors cursor-pointer text-xs"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>Télécharger</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
