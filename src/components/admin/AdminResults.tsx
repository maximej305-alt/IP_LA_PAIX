import React, { useState, useRef } from 'react';
import { 
  FileSpreadsheet, 
  UploadCloud, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  Clock, 
  Eye, 
  Download, 
  Plus, 
  Calendar, 
  Sparkles,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { ResultPublication, StudentResultRecord, LevelItem } from '../../types';
import { parseExcelWorkbook, createSampleSchoolExcelBuffer } from '../../services/excelParser';
import { dataStore } from '../../services/store';

interface AdminResultsProps {
  publications: ResultPublication[];
  levels: LevelItem[];
  onUpdatePublications: (pubs: ResultPublication[]) => void;
}

export const AdminResults: React.FC<AdminResultsProps> = ({
  publications = [],
  levels = [],
  onUpdatePublications,
}) => {
  const safePubs = Array.isArray(publications) ? publications : [];
  const safeLevels = Array.isArray(levels) ? levels : [];
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [title, setTitle] = useState('');
  const [academicYear, setAcademicYear] = useState('2026-2027');
  const [term, setTerm] = useState<ResultPublication['term']>('1er Trimestre');
  const [levelId, setLevelId] = useState('ALL');
  const [classId, setClassId] = useState('ALL');
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledDate, setScheduledDate] = useState('');
  const [allowDownload, setAllowDownload] = useState(true);

  // File state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<{
    students: StudentResultRecord[];
    sheets: string[];
    count: number;
    detectedColumns: Record<string, string | undefined>;
  } | null>(null);
  const [parsingError, setParsingError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setParsingError(null);
    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const buffer = evt.target?.result as ArrayBuffer;
        const result = parseExcelWorkbook(buffer, 'Classe standard', 'Secondaire Technique');

        if (!result.success || result.students.length === 0) {
          setParsingError('Impossible d\'extraire les données du fichier. Vérifiez qu\'il s\'agit d\'un fichier Excel valide.');
          setIsProcessing(false);
          return;
        }

        setParsedData({
          students: result.students,
          sheets: result.sheets,
          count: result.totalCount,
          detectedColumns: result.detectedColumns,
        });
        if (!title) {
          setTitle(`Bulletins ${term} ${academicYear}`);
        }
        setIsProcessing(false);
      } catch (err: unknown) {
        setParsingError(err instanceof Error ? err.message : 'Erreur de lecture du fichier Excel');
        setIsProcessing(false);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleLoadTestExcel = () => {
    setIsProcessing(true);
    setParsingError(null);

    setTimeout(() => {
      const sampleBuffer = createSampleSchoolExcelBuffer();
      const result = parseExcelWorkbook(sampleBuffer.buffer, 'Terminale F2', 'Terminale');

      setSelectedFile(new File([sampleBuffer], 'BULLETINS_OFFICIELS_IPP_2026.xlsx', {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      }));

      setParsedData({
        students: result.students,
        sheets: result.sheets,
        count: result.totalCount,
        detectedColumns: result.detectedColumns,
      });

      setTitle(`Résultats Spéciaux ${term} ${academicYear}`);
      setIsProcessing(false);
    }, 300);
  };

  const handleSavePublication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parsedData || !parsedData.students.length) {
      setParsingError('Veuillez d\'abord charger un fichier Excel valide.');
      return;
    }

    const newPubId = `pub-${Date.now().toString(36)}`;
    const newPub: ResultPublication = {
      id: newPubId,
      title: title || `Résultats ${term} ${academicYear}`,
      academicYear,
      term,
      levelId,
      classId,
      scheduledPublishDate: isScheduled && scheduledDate ? new Date(scheduledDate).toISOString() : undefined,
      isPublished: !isScheduled,
      allowOriginalDownload: allowDownload,
      originalFileName: selectedFile?.name || 'BULLETINS_ORIGINAL.xlsx',
      fileSize: selectedFile ? `${(selectedFile.size / 1024).toFixed(1)} Ko` : '45.0 Ko',
      parsedStudentsCount: parsedData.count,
      sheetsList: parsedData.sheets,
      createdAt: new Date().toISOString(),
      uploadedBy: 'Administration IPP',
    };

    // Save publication and cache students
    const updated = [newPub, ...safePubs];
    dataStore.savePublications(updated);
    dataStore.saveParsedStudentsCache(newPubId, parsedData.students);
    onUpdatePublications(updated);

    // Reset modal
    setShowUploadModal(false);
    setSelectedFile(null);
    setParsedData(null);
    setTitle('');
    setIsScheduled(false);
    setScheduledDate('');
  };

  const handleDeletePublication = (pubId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette publication de résultats ?')) {
      const updated = safePubs.filter((p) => p.id !== pubId);
      dataStore.savePublications(updated);
      onUpdatePublications(updated);
    }
  };

  const handleTogglePublish = (pubId: string) => {
    const updated = safePubs.map((p) => {
      if (p.id === pubId) {
        return { ...p, isPublished: !p.isPublished };
      }
      return p;
    });
    dataStore.savePublications(updated);
    onUpdatePublications(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header with New Upload button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-lg border border-slate-200 shadow-2xs">
        <div>
          <h2 className="text-xl font-bold text-[#1A365D] flex items-center">
            <FileSpreadsheet className="w-5 h-5 mr-2 text-[#1A365D]" />
            <span>Gestion des Bulletins & Résultats Excel</span>
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Uploadez directement les fichiers Excel bruts des professeurs. Le moteur détecte automatiquement les noms, moyennes, rangs et décisions.
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2.5 bg-[#1A365D] hover:bg-[#122642] text-white rounded text-xs font-bold transition-colors flex items-center space-x-1.5 shadow-2xs cursor-pointer shrink-0"
        >
          <UploadCloud className="w-4 h-4 text-[#F27D26]" />
          <span>Nouvelle Publication Excel</span>
        </button>
      </div>

      {/* Publications List */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-sm text-[#1A365D]">
            Publications Existantes ({safePubs.length})
          </h3>
          <span className="text-xs text-slate-500">Moteur On-Demand actif</span>
        </div>

        {safePubs.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            <FileSpreadsheet className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-xs">Aucune publication de résultats pour le moment.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {safePubs.map((pub) => (
              <div key={pub.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-bold text-[#1A365D]">{pub.title}</h4>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      pub.isPublished 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {pub.isPublished ? '● Publié en ligne' : '⏳ Publication Programmée'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>Année : {pub.academicYear}</span>
                    <span>•</span>
                    <span>Période : {pub.term}</span>
                    <span>•</span>
                    <span>Fichier source : <strong>{pub.originalFileName}</strong> ({pub.fileSize})</span>
                    <span>•</span>
                    <span className="text-[#1A365D] font-semibold">{pub.parsedStudentsCount} élèves</span>
                  </div>

                  {pub.scheduledPublishDate && !pub.isPublished && (
                    <p className="text-xs text-amber-700 font-medium flex items-center pt-0.5">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      Date de diffusion : {new Date(pub.scheduledPublishDate).toLocaleString('fr-FR')}
                    </p>
                  )}
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={() => handleTogglePublish(pub.id)}
                    className={`px-3 py-1.5 rounded text-xs font-bold transition-colors cursor-pointer ${
                      pub.isPublished
                        ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        : 'bg-[#F27D26] text-white hover:bg-[#d96615]'
                    }`}
                  >
                    {pub.isPublished ? 'Désactiver' : 'Publier Maintenant'}
                  </button>

                  <button
                    onClick={() => handleDeletePublication(pub.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 transition-colors cursor-pointer"
                    title="Supprimer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload & Configure Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-[#1A365D] mb-1 flex items-center">
              <UploadCloud className="w-5 h-5 mr-2 text-[#1A365D]" />
              <span>Publier des Résultats depuis un Fichier Excel</span>
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Respecte le fichier original de l'enseignant (toutes matières et feuilles conservées).
            </p>

            <form onSubmit={handleSavePublication} className="space-y-4">
              {/* File Upload Box */}
              <div className="border-2 border-dashed border-slate-300 rounded p-6 text-center hover:border-[#1A365D] transition-colors bg-[#F8FAFC]">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".xlsx, .xls, .csv"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <FileSpreadsheet className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                
                {selectedFile ? (
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-900">
                      Fichier sélectionné : {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} Ko)
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs text-[#1A365D] font-semibold underline cursor-pointer"
                    >
                      Changer de fichier
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-800">
                      Glissez votre fichier Excel ici ou cliquez pour parcourir
                    </p>
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-1.5 bg-[#1A365D] text-white text-xs font-bold rounded hover:bg-[#122642] cursor-pointer"
                      >
                        Parcourir l'ordinateur
                      </button>

                      <button
                        type="button"
                        onClick={handleLoadTestExcel}
                        className="px-3 py-1.5 bg-orange-50 text-orange-950 text-xs font-bold rounded hover:bg-orange-100 border border-orange-200 flex items-center cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 mr-1 text-[#F27D26]" />
                        Générer un Excel de test (Terminale F2, etc.)
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Extraction Preview */}
              {parsedData && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-bold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      Analyse réussie : {parsedData.count} élèves détectés sur {parsedData.sheets.length} feuille(s) ({parsedData.sheets.join(', ')})
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-800 flex flex-wrap gap-x-4 gap-y-1 pt-1 border-t border-emerald-200/60">
                    <span>Nom : <strong>{parsedData.detectedColumns.nameKey || 'Auto'}</strong></span>
                    <span>Moyenne : <strong>{parsedData.detectedColumns.averageKey || 'Auto'}</strong></span>
                    <span>Rang : <strong>{parsedData.detectedColumns.rankKey || 'Auto'}</strong></span>
                    <span>Décision : <strong>{parsedData.detectedColumns.decisionKey || 'Auto'}</strong></span>
                  </div>
                </div>
              )}

              {parsingError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded text-xs font-semibold text-red-700 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{parsingError}</span>
                </div>
              )}

              {/* Metadata Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Titre de la Publication <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex : Bulletins du 1er Trimestre 2026-2027"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-slate-300 rounded px-3 py-2 text-xs font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#1A365D] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Période Pédagogique
                  </label>
                  <select
                    value={term}
                    onChange={(e) => setTerm(e.target.value as ResultPublication['term'])}
                    className="w-full bg-[#F8FAFC] border border-slate-300 rounded px-3 py-2 text-xs font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#1A365D] focus:outline-none"
                  >
                    <option value="1er Trimestre">1er Trimestre</option>
                    <option value="2ème Trimestre">2ème Trimestre</option>
                    <option value="3ème Trimestre">3ème Trimestre</option>
                    <option value="Examen Blanc">Examen Blanc (BAC / BT)</option>
                    <option value="Annuel">Bilan Annuel</option>
                  </select>
                </div>
              </div>

              {/* Scheduled release checkbox & datepicker */}
              <div className="p-4 bg-[#F8FAFC] rounded border border-slate-200 space-y-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isScheduled}
                    onChange={(e) => setIsScheduled(e.target.checked)}
                    className="w-4 h-4 rounded text-[#1A365D] focus:ring-[#1A365D]"
                  />
                  <span className="text-xs font-bold text-slate-800">
                    Programmer une date/heure de publication future (Compte à rebours)
                  </span>
                </label>

                {isScheduled && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Date et Heure d'ouverture officielle :
                    </label>
                    <input
                      type="datetime-local"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-xs font-medium text-slate-900 focus:ring-2 focus:ring-[#1A365D] focus:outline-none"
                    />
                  </div>
                )}

                <label className="flex items-center space-x-2 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={allowDownload}
                    onChange={(e) => setAllowDownload(e.target.checked)}
                    className="w-4 h-4 rounded text-[#1A365D] focus:ring-[#1A365D]"
                  />
                  <span className="text-xs font-medium text-slate-700">
                    Autoriser les élèves et parents à télécharger le fichier Excel original
                  </span>
                </label>
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded text-xs font-bold hover:bg-slate-200 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={!parsedData || isProcessing}
                  className="px-5 py-2 bg-[#1A365D] text-white rounded text-xs font-bold hover:bg-[#122642] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  Enregistrer et Activer la Publication
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
