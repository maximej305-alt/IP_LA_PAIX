import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Trash2, 
  Download, 
  FileSpreadsheet 
} from 'lucide-react';
import { SchoolDocument, DocumentCategory } from '../../types';
import { dataStore } from '../../services/store';

interface AdminDocumentsProps {
  documents: SchoolDocument[];
  onUpdateDocuments: (docs: SchoolDocument[]) => void;
}

export const AdminDocuments: React.FC<AdminDocumentsProps> = ({
  documents = [],
  onUpdateDocuments,
}) => {
  const safeDocs = Array.isArray(documents) ? documents : [];
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DocumentCategory>('reglements');
  const [fileFormat, setFileFormat] = useState<'pdf' | 'xlsx' | 'docx'>('pdf');
  const [fileSize, setFileSize] = useState('245 Ko');
  const [description, setDescription] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newDoc: SchoolDocument = {
      id: `doc-${Date.now().toString(36)}`,
      title,
      category,
      downloadUrl: '#',
      fileFormat,
      fileSize,
      uploadedAt: new Date().toISOString().split('T')[0],
      downloadsCount: 0,
      description,
      isArchived: false,
    };

    const updated = [newDoc, ...safeDocs];
    dataStore.saveDocuments(updated);
    onUpdateDocuments(updated);

    setShowModal(false);
    setTitle('');
    setDescription('');
  };

  const handleDelete = (id: string) => {
    if (confirm('Supprimer ce document téléchargeable ?')) {
      const updated = safeDocs.filter((d) => d.id !== id);
      dataStore.saveDocuments(updated);
      onUpdateDocuments(updated);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540] flex items-center">
            <FileText className="w-5 h-5 mr-2 text-blue-900" />
            <span>Espace Téléchargement & Documents Officiels</span>
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Mettez à disposition des élèves et parents les règlements, formulaires, fiches d'ateliers et calendriers.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#0A2540] hover:bg-blue-900 text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 shadow-xs cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Ajouter un Document</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {safeDocs.map((doc) => (
          <div key={doc.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex justify-between items-start">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-800 rounded uppercase">
                  {doc.fileFormat}
                </span>
                <span className="text-[10px] text-slate-400">{doc.category}</span>
              </div>
              <h4 className="text-sm font-bold text-[#0A2540]">{doc.title}</h4>
              <p className="text-xs text-slate-600 line-clamp-2">{doc.description}</p>
              <div className="text-[11px] text-slate-400 pt-1">
                Taille : {doc.fileSize} • {doc.downloadsCount} téléchargements
              </div>
            </div>

            <button
              onClick={() => handleDelete(doc.id)}
              className="text-slate-400 hover:text-red-600 p-1"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-[#0A2540] mb-4">
              Ajouter un Document Officiel
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Intitulé du document <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Guide de Stage en Entreprise 2026-2027"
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
                    onChange={(e) => setCategory(e.target.value as DocumentCategory)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  >
                    <option value="reglements">Règlements & Textes</option>
                    <option value="calendriers">Calendriers</option>
                    <option value="programmes">Programmes Pédagogiques</option>
                    <option value="formulaires">Formulaires & Fiches</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Format du Fichier
                  </label>
                  <select
                    value={fileFormat}
                    onChange={(e) => setFileFormat(e.target.value as typeof fileFormat)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  >
                    <option value="pdf">Document PDF (.pdf)</option>
                    <option value="xlsx">Tableur Excel (.xlsx)</option>
                    <option value="docx">Document Word (.docx)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description succincte
                </label>
                <textarea
                  rows={3}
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
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
