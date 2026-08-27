import React, { useState, useEffect } from 'react';
import { 
  FileSpreadsheet, 
  Search, 
  Clock, 
  Calendar, 
  Award, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  Printer, 
  ShieldCheck, 
  Lock, 
  Sparkles, 
  RefreshCw,
  Info,
  Building,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ResultPublication, StudentResultRecord, LevelItem, SchoolSettings } from '../types';
import { queryStudentResult } from '../services/excelParser';
import { dataStore } from '../services/store';

interface ResultsModuleProps {
  publications: ResultPublication[];
  levels: LevelItem[];
  settings: SchoolSettings;
}

export const ResultsModule: React.FC<ResultsModuleProps> = ({
  publications,
  levels,
  settings,
}) => {
  const [selectedPubId, setSelectedPubId] = useState<string>('');
  const [selectedLevelId, setSelectedLevelId] = useState<string>('');
  const [selectedClassId, setSelectedClassId] = useState<string>('');
  const [studentNameQuery, setStudentNameQuery] = useState<string>('');
  const [searchTriggered, setSearchTriggered] = useState<boolean>(false);
  const [searchResults, setSearchResults] = useState<StudentResultRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Rate limiting tracker
  const [searchCount, setSearchCount] = useState<number>(0);
  const [lastSearchTime, setLastSearchTime] = useState<number>(0);

  // Countdown State
  const [timeRemaining, setTimeRemaining] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    totalMs: number;
  } | null>(null);

  // Filter published vs scheduled
  const publishedPubs = publications.filter((p) => {
    if (!p.isPublished && p.scheduledPublishDate) {
      const targetTime = new Date(p.scheduledPublishDate).getTime();
      return Date.now() >= targetTime;
    }
    return p.isPublished;
  });

  const scheduledPubs = publications.filter((p) => {
    if (!p.isPublished && p.scheduledPublishDate) {
      const targetTime = new Date(p.scheduledPublishDate).getTime();
      return Date.now() < targetTime;
    }
    return false;
  });

  // Select first publication by default
  useEffect(() => {
    if (publishedPubs.length > 0 && !selectedPubId) {
      setSelectedPubId(publishedPubs[0].id);
    } else if (publishedPubs.length === 0 && scheduledPubs.length > 0 && !selectedPubId) {
      setSelectedPubId(scheduledPubs[0].id);
    }
  }, [publishedPubs, scheduledPubs, selectedPubId]);

  // Selected Publication object
  const currentPub = publications.find((p) => p.id === selectedPubId);

  // Countdown timer calculation
  useEffect(() => {
    if (!currentPub || !currentPub.scheduledPublishDate || currentPub.isPublished) {
      setTimeRemaining(null);
      return;
    }

    const calculateTime = () => {
      const target = new Date(currentPub.scheduledPublishDate!).getTime();
      const now = Date.now();
      const diff = target - now;

      if (diff <= 0) {
        setTimeRemaining(null);
        // Auto publish
        currentPub.isPublished = true;
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeRemaining({ days, hours, minutes, seconds, totalMs: diff });
      }
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [currentPub]);

  // Available classes for selected level
  const activeLevelObj = levels.find((l) => l.id === selectedLevelId || l.name === selectedLevelId);
  const availableClasses = activeLevelObj ? activeLevelObj.classes : [];

  // Execute on-demand search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Rate Limiting Protection (Anti-scraping)
    const now = Date.now();
    if (now - lastSearchTime < 1200) {
      setErrorMessage('Veuillez patienter un instant entre deux recherches.');
      return;
    }
    if (searchCount > 25 && now - lastSearchTime < 60000) {
      setErrorMessage('Limite temporaire de sécurité atteinte. Réessayez dans une minute.');
      return;
    }

    setLastSearchTime(now);
    setSearchCount((prev) => prev + 1);

    if (!selectedPubId) {
      setErrorMessage('Veuillez sélectionner une session de publication de résultats.');
      return;
    }

    if (!studentNameQuery.trim() || studentNameQuery.trim().length < 2) {
      setErrorMessage('Veuillez renseigner au moins 2 lettres du nom ou prénom de l\'élève.');
      return;
    }

    setIsLoading(true);
    setSearchTriggered(true);

    setTimeout(() => {
      // Fetch students from cached parsed Excel source
      const cachedStudents = dataStore.getParsedStudentsCache(selectedPubId);
      
      const results = queryStudentResult(cachedStudents, {
        levelName: selectedLevelId && selectedLevelId !== 'ALL' ? (activeLevelObj?.name || selectedLevelId) : undefined,
        className: selectedClassId && selectedClassId !== 'ALL' ? selectedClassId : undefined,
        studentQuery: studentNameQuery.trim(),
      });

      setSearchResults(results);
      setIsLoading(false);

      if (results.length > 0) {
        const top = results[0];
        if (top.decision.includes('ADMIS') || top.decision.includes('HONNEUR') || top.generalAverage >= 10) {
          try {
            confetti({
              particleCount: 50,
              spread: 60,
              origin: { y: 0.7 },
              colors: ['#0A2540', '#D97706', '#10B981', '#3B82F6'],
            });
          } catch {
            // Ignore if blocked
          }
        }
      }
    }, 280);
  };

  const handlePrint = (studentId: string) => {
    window.print();
  };

  const handleDownloadSampleExcel = () => {
    const pub = currentPub;
    if (!pub) return;
    alert(`Téléchargement sécurisé du document original ${pub.originalFileName} initié.`);
  };

  return (
    <section id="resultats" className="py-16 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 bg-white border border-slate-200 px-3 py-1 rounded-full text-xs font-bold text-[#1A365D] mb-3 shadow-2xs">
            <FileSpreadsheet className="w-4 h-4 text-[#F27D26]" />
            <span>Portail Numérique Officiel des Résultats</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1A365D]">
            Consultation des Bulletins & Résultats
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Recherche instantanée et sécurisée à la demande directement depuis les documents originaux de l'établissement.
          </p>
        </div>

        {/* Status 1: Scheduled Results Countdown */}
        {timeRemaining && currentPub && (
          <div className="max-w-2xl mx-auto mb-10 bg-[#1A365D] text-white rounded-lg p-6 sm:p-8 shadow-lg text-center border-2 border-[#F27D26]">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#F27D26] text-white text-xs font-black uppercase tracking-wider mb-3">
              <Clock className="w-3.5 h-3.5" />
              <span>Publication Programmée</span>
            </span>

            <h3 className="text-xl sm:text-2xl font-bold mb-1">
              {currentPub.title}
            </h3>
            <p className="text-xs text-slate-300 mb-6">
              Date officielle de diffusion : {new Date(currentPub.scheduledPublishDate!).toLocaleString('fr-FR', {
                dateStyle: 'full',
                timeStyle: 'short',
              })}
            </p>

            <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto">
              <div className="bg-white/10 rounded-lg p-3 border border-white/20">
                <span className="block text-2xl sm:text-4xl font-black text-[#F27D26]">
                  {String(timeRemaining.days).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs text-slate-300 font-semibold uppercase tracking-wider">
                  Jours
                </span>
              </div>

              <div className="bg-white/10 rounded-lg p-3 border border-white/20">
                <span className="block text-2xl sm:text-4xl font-black text-[#F27D26]">
                  {String(timeRemaining.hours).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs text-slate-300 font-semibold uppercase tracking-wider">
                  Heures
                </span>
              </div>

              <div className="bg-white/10 rounded-lg p-3 border border-white/20">
                <span className="block text-2xl sm:text-4xl font-black text-[#F27D26]">
                  {String(timeRemaining.minutes).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs text-slate-300 font-semibold uppercase tracking-wider">
                  Minutes
                </span>
              </div>

              <div className="bg-white/10 rounded-lg p-3 border border-white/20">
                <span className="block text-2xl sm:text-4xl font-black text-[#F27D26]">
                  {String(timeRemaining.seconds).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs text-slate-300 font-semibold uppercase tracking-wider">
                  Secondes
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 mt-5 italic">
              La consultation s'activera automatiquement dès l'ouverture officielle.
            </p>
          </div>
        )}

        {/* Status 2: No published results available at all */}
        {publishedPubs.length === 0 && !timeRemaining && (
          <div className="max-w-xl mx-auto text-center p-8 bg-white rounded-lg border border-slate-200 mb-8 shadow-sm">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#1A365D]">Aucun résultat disponible actuellement</h3>
            <p className="text-xs text-slate-600 mt-1">
              Les résultats des délibérations seront publiés ici dès validation par le conseil des professeurs.
            </p>
          </div>
        )}

        {/* Main Search Panel */}
        {publishedPubs.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#1A365D] text-white rounded-lg p-6 sm:p-8 shadow-lg border border-slate-700">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/20">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded bg-[#F27D26] text-white flex items-center justify-center font-bold text-xs shadow-sm">
                    <Search className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Moteur de Recherche des Notes</h3>
                    <p className="text-xs text-slate-300">Recherche nominative par classe & niveau</p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 text-xs text-emerald-400 bg-white/10 px-2.5 py-1 rounded">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-semibold">Données Sécurisées</span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSearch} className="space-y-4" id="form-search-results">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {/* Publication Select */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      1. Session / Publication <span className="text-[#F27D26]">*</span>
                    </label>
                    <select
                      id="select-pub"
                      value={selectedPubId}
                      onChange={(e) => setSelectedPubId(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded p-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26] [&>option]:text-slate-900 [&>option]:bg-white"
                    >
                      {publishedPubs.map((pub) => (
                        <option key={pub.id} value={pub.id}>
                          {pub.title} ({pub.term})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Level Select */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      2. Niveau d'études
                    </label>
                    <select
                      id="select-level"
                      value={selectedLevelId}
                      onChange={(e) => {
                        setSelectedLevelId(e.target.value);
                        setSelectedClassId('');
                      }}
                      className="w-full bg-white/10 border border-white/20 rounded p-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26] [&>option]:text-slate-900 [&>option]:bg-white"
                    >
                      <option value="ALL">Tous les Niveaux</option>
                      {levels.map((lvl) => (
                        <option key={lvl.id} value={lvl.name}>
                          {lvl.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Class Select */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      3. Classe / Série
                    </label>
                    <select
                      id="select-class"
                      value={selectedClassId}
                      onChange={(e) => setSelectedClassId(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded p-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26] [&>option]:text-slate-900 [&>option]:bg-white"
                    >
                      <option value="ALL">Toutes les classes</option>
                      {availableClasses.length > 0 ? (
                        availableClasses.map((cls) => (
                          <option key={cls.id} value={cls.name}>
                            {cls.name} {cls.series ? `(${cls.series})` : ''}
                          </option>
                        ))
                      ) : (
                        levels.flatMap((l) => l.classes).map((cls) => (
                          <option key={cls.id} value={cls.name}>
                            {cls.name} {cls.series ? `(${cls.series})` : ''}
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                </div>

                {/* Name Query Input & Submit */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end pt-1">
                  <div className="sm:col-span-9">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      4. Nom ou Prénom de l'élève <span className="text-[#F27D26]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="input-student-name"
                        placeholder="Ex : Asima, Kouassi, Diomandé, Bamba..."
                        value={studentNameQuery}
                        onChange={(e) => setStudentNameQuery(e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded pl-9 pr-3 py-2.5 text-xs sm:text-sm font-semibold text-white focus:outline-none focus:border-[#F27D26] placeholder:text-slate-400"
                      />
                      <Search className="w-4 h-4 text-slate-300 absolute left-3 top-3" />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      id="btn-submit-search"
                      disabled={isLoading}
                      className="w-full bg-[#F27D26] hover:bg-orange-600 text-white font-bold py-2.5 px-4 rounded text-xs sm:text-sm transition-colors flex items-center justify-center space-x-2 shadow-sm cursor-pointer disabled:opacity-50 uppercase tracking-wider"
                    >
                      {isLoading ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Recherche...</span>
                        </>
                      ) : (
                        <>
                          <Search className="w-4 h-4" />
                          <span>Rechercher</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-900/40 border border-red-500 rounded text-xs font-semibold text-red-200 flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </form>

              {/* Example query prompt for test */}
              <div className="mt-4 pt-3 border-t border-white/20 flex flex-wrap items-center justify-between text-xs text-slate-300 gap-2">
                <div className="flex items-center space-x-1.5">
                  <Info className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>
                    Exemple de test : <strong>Terminale F2</strong> + nom <strong>Asima</strong>
                  </span>
                </div>

                {currentPub?.allowOriginalDownload && (
                  <button
                    onClick={handleDownloadSampleExcel}
                    className="text-orange-300 font-semibold hover:underline flex items-center cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 mr-1" />
                    <span>Télécharger le document source ({currentPub.originalFileName})</span>
                  </button>
                )}
              </div>
            </div>

            {/* Search Results Display Area */}
            {searchTriggered && !isLoading && (
              <div className="mt-8 space-y-6">
                {searchResults.length === 0 ? (
                  <div className="p-8 text-center bg-white rounded-lg border border-slate-200 shadow-sm">
                    <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                    <h4 className="text-base font-bold text-slate-800">Aucun élève trouvé</h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                      Vérifiez l'orthographe du nom ou essayez sans spécifier la classe si l'élève a changé de série.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#1A365D] flex items-center">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-1.5" />
                        <span>{searchResults.length} Résultat(s) trouvé(s)</span>
                      </h4>
                      <span className="text-xs text-slate-500">Document officiel certifié</span>
                    </div>

                    {/* Result Cards */}
                    {searchResults.map((st) => {
                      const isAdmis = st.decision.includes('ADMIS') || st.decision.includes('HONNEUR') || st.generalAverage >= 10;
                      return (
                        <div
                          key={st.id}
                          id={`result-card-${st.id}`}
                          className="bg-white rounded-lg p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden"
                        >
                          {/* Institutional Watermark */}
                          <div className="absolute right-4 bottom-4 opacity-5 pointer-events-none select-none text-9xl font-black text-[#1A365D]">
                            IPP
                          </div>

                          {/* Official Card Header */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-slate-200 gap-3">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 rounded bg-[#1A365D] text-white flex flex-col items-center justify-center font-bold border border-[#F27D26]">
                                <Award className="w-5 h-5 text-[#F27D26]" />
                                <span className="text-[9px] uppercase font-black">IPP</span>
                              </div>
                              <div>
                                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">
                                  INSTITUT POLYTECHNIQUE LA PAIX
                                </span>
                                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#1A365D]">
                                  {st.fullName}
                                </h3>
                              </div>
                            </div>

                            <div className="text-left sm:text-right">
                              <span className="inline-block px-3 py-1 bg-slate-100 text-slate-800 text-xs font-bold rounded">
                                {st.className} ({st.levelName})
                              </span>
                              <span className="block text-[11px] text-slate-400 mt-1">
                                {currentPub?.title} • {currentPub?.academicYear}
                              </span>
                            </div>
                          </div>

                          {/* Clean Grade Presentation per §27 requirement */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                            {/* General Average */}
                            <div className="bg-[#F8FAFC] p-4 rounded border border-slate-200 text-center">
                              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                                Moyenne Générale
                              </span>
                              <span className="text-3xl font-black text-[#1A365D]">
                                {st.generalAverage.toFixed(2).replace('.', ',')}
                              </span>
                              <span className="text-xs text-slate-500 font-semibold ml-1">/ 20</span>
                            </div>

                            {/* Rank */}
                            <div className="bg-[#F8FAFC] p-4 rounded border border-slate-200 text-center">
                              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                                Rang de la Classe
                              </span>
                              <span className="text-3xl font-black text-blue-900">
                                {st.rank}
                              </span>
                            </div>

                            {/* Decision */}
                            <div className={`p-4 rounded border text-center ${
                              isAdmis 
                                ? 'bg-emerald-50 text-emerald-900 border-emerald-200' 
                                : 'bg-red-50 text-red-900 border-red-200'
                            }`}>
                              <span className="text-xs font-bold uppercase tracking-wider block mb-1 opacity-80">
                                Décision du Conseil
                              </span>
                              <span className="text-2xl font-black tracking-wide">
                                {st.decision}
                              </span>
                            </div>
                          </div>

                          {/* Card Footer with verification & print */}
                          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-3">
                            <div className="flex items-center space-x-2">
                              <ShieldCheck className="w-4 h-4 text-emerald-600" />
                              <span>Fiche générée automatiquement d'après le relevé officiel de notes</span>
                            </div>

                            <button
                              onClick={() => handlePrint(st.id)}
                              className="px-3.5 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center space-x-1.5 transition-colors cursor-pointer"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>Imprimer le Relevé</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
