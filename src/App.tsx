import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { PageHeaderBanner } from './components/PageHeaderBanner';
import { UrgentAnnouncements } from './components/UrgentAnnouncements';
import { HeroPresentation } from './components/HeroPresentation';
import { ResultsModule } from './components/ResultsModule';
import { NewsSection } from './components/NewsSection';
import { EventsSection } from './components/EventsSection';
import { DocumentsSection } from './components/DocumentsSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { NotificationsSection } from './components/NotificationsSection';
import { Footer } from './components/Footer';
import { NotificationModal } from './components/NotificationModal';
import { ArchitectureDocsModal } from './components/ArchitectureDocsModal';

// Admin Components
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminResults } from './components/admin/AdminResults';
import { AdminAnnouncements } from './components/admin/AdminAnnouncements';
import { AdminNews } from './components/admin/AdminNews';
import { AdminEvents } from './components/admin/AdminEvents';
import { AdminDocuments } from './components/admin/AdminDocuments';
import { AdminGallery } from './components/admin/AdminGallery';
import { AdminNotifications } from './components/admin/AdminNotifications';
import { AdminSettings } from './components/admin/AdminSettings';

import { dataStore } from './services/store';
import { soundNotificationService } from './services/soundNotification';
import { 
  AdminUser, 
  SchoolSettings, 
  LevelItem, 
  ResultPublication, 
  Announcement, 
  NewsItem, 
  SchoolEvent, 
  SchoolDocument, 
  GalleryAlbum,
  SystemNotification
} from './types';
import { 
  Home, 
  FileSpreadsheet, 
  Megaphone, 
  Bell, 
  Calendar, 
  ChevronRight,
  BookOpen
} from 'lucide-react';

export default function App() {
  // App views: 'public' | 'admin_login' | 'admin_portal'
  const [currentView, setCurrentView] = useState<'public' | 'admin_login' | 'admin_portal'>('public');
  const [adminTab, setAdminTab] = useState<string>('dashboard');
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);

  // Standalone active page in public site
  const [activePage, setActivePage] = useState<string>('accueil');

  // Modals state
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const [isDocsModalOpen, setIsDocsModalOpen] = useState(false);

  // Application Data State
  const [settings, setSettings] = useState<SchoolSettings>(dataStore.getSchoolSettings());
  const [levels, setLevels] = useState<LevelItem[]>(dataStore.getLevels());
  const [publications, setPublications] = useState<ResultPublication[]>(dataStore.getPublications());
  const [announcements, setAnnouncements] = useState<Announcement[]>(dataStore.getAnnouncements());
  const [news, setNews] = useState<NewsItem[]>(dataStore.getNews());
  const [events, setEvents] = useState<SchoolEvent[]>(dataStore.getEvents());
  const [documents, setDocuments] = useState<SchoolDocument[]>(dataStore.getDocuments());
  const [gallery, setGallery] = useState<GalleryAlbum[]>(dataStore.getGallery());
  const [notifications, setNotifications] = useState<SystemNotification[]>(dataStore.getNotifications());

  const [soundEnabled, setSoundEnabled] = useState<boolean>(soundNotificationService.isSoundEnabled());

  useEffect(() => {
    // Check if user was logged in
    const user = dataStore.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    soundNotificationService.setSoundEnabled(next);
    setSoundEnabled(next);
    if (next) {
      soundNotificationService.playChime('information');
    }
  };

  const handleNavigate = (pageId: string) => {
    if (currentView !== 'public') {
      setCurrentView('public');
    }
    
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdmin = () => {
    if (currentUser) {
      setCurrentView('admin_portal');
    } else {
      setCurrentView('admin_login');
    }
  };

  const handleLoginSuccess = (user: AdminUser) => {
    setCurrentUser(user);
    setCurrentView('admin_portal');
  };

  const handleLogout = () => {
    dataStore.setCurrentUser(null);
    setCurrentUser(null);
    setCurrentView('public');
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.isRead).length;
  const activeAnnouncementsCount = announcements.filter((a) => a.isActive).length;

  const handleMarkAllNotificationsRead = () => {
    const updated = notifications.map((n) => ({ ...n, isRead: true }));
    setNotifications(updated);
  };

  // Render Admin Login View
  if (currentView === 'admin_login') {
    return (
      <AdminLogin
        onLoginSuccess={handleLoginSuccess}
        onBackToSite={() => setCurrentView('public')}
      />
    );
  }

  // Render Admin Back-Office Portal
  if (currentView === 'admin_portal' && currentUser) {
    return (
      <AdminLayout
        currentUser={currentUser}
        activeTab={adminTab}
        onSelectTab={setAdminTab}
        onLogout={handleLogout}
        onBackToSite={() => setCurrentView('public')}
        onOpenDocsSpec={() => setIsDocsModalOpen(true)}
      >
        {adminTab === 'dashboard' && (
          <AdminDashboard
            currentUser={currentUser}
            publications={publications}
            announcements={announcements}
            news={news}
            events={events}
            documents={documents}
            onNavigateTab={setAdminTab}
            onOpenDocsSpec={() => setIsDocsModalOpen(true)}
          />
        )}

        {adminTab === 'results' && (
          <AdminResults
            publications={publications}
            levels={levels}
            onUpdatePublications={(pubs) => {
              setPublications(pubs);
            }}
          />
        )}

        {adminTab === 'announcements' && (
          <AdminAnnouncements
            announcements={announcements}
            onUpdateAnnouncements={setAnnouncements}
          />
        )}

        {adminTab === 'news' && (
          <AdminNews
            news={news}
            onUpdateNews={setNews}
          />
        )}

        {adminTab === 'events' && (
          <AdminEvents
            events={events}
            onUpdateEvents={setEvents}
          />
        )}

        {adminTab === 'documents' && (
          <AdminDocuments
            documents={documents}
            onUpdateDocuments={setDocuments}
          />
        )}

        {adminTab === 'gallery' && (
          <AdminGallery
            gallery={gallery}
            onUpdateGallery={setGallery}
          />
        )}

        {adminTab === 'notifications' && (
          <AdminNotifications
            onNotificationBroadcast={() => {
              setNotifications(dataStore.getNotifications());
            }}
          />
        )}

        {adminTab === 'settings' && (
          <AdminSettings
            settings={settings}
            levels={levels}
            onUpdateSettings={setSettings}
            onUpdateLevels={setLevels}
          />
        )}

        {/* Architecture Spec Modal in Admin */}
        <ArchitectureDocsModal
          isOpen={isDocsModalOpen}
          onClose={() => setIsDocsModalOpen(false)}
        />
      </AdminLayout>
    );
  }

  // Public Institutional Website with Standalone Dedicated Pages
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-amber-400 selection:text-slate-950 pb-16 lg:pb-0">
      
      {/* 1. TOP INSTITUTIONAL HEADER */}
      <Header
        settings={settings}
        urgentAnnouncements={announcements}
        unreadNotificationsCount={unreadNotificationsCount}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        activeSection={activePage}
        onOpenNotifications={() => handleNavigate('notifications')}
        onOpenAdmin={handleOpenAdmin}
        onOpenDocsSpec={() => setIsDocsModalOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* 2. DEDICATED STANDALONE PAGES ROUTING (Each page is isolated and linked) */}
      <main className="flex-1">
        
        {/* PAGE 1: ACCUEIL */}
        {activePage === 'accueil' && (
          <div>
            <HeroPresentation
              settings={settings}
              announcements={announcements}
              publications={publications}
              onNavigate={handleNavigate}
            />
          </div>
        )}

        {/* PAGE 2: RÉSULTATS ET BULLETINS */}
        {activePage === 'resultats' && (
          <div>
            <PageHeaderBanner
              title="Consultation des Résultats Scolaires"
              category="Notes & Bulletins"
              description="Accédez aux relevés de notes et bulletins trimestriels officiels de l'Institut. Recherche rapide et sécurisée sans frais."
              onBackToHome={() => handleNavigate('accueil')}
              badge="0 FCFA"
            />
            <ResultsModule
              publications={publications}
              levels={levels}
              settings={settings}
            />
          </div>
        )}

        {/* PAGE 3: COMMUNIQUÉS OFFICIELS */}
        {activePage === 'communiques' && (
          <div>
            <PageHeaderBanner
              title="Communiqués & Notes Officielles"
              category="Communiqués"
              description="Consultez les notes de service, arrêtés de la direction et consignes d'examens officielles de l'établissement."
              onBackToHome={() => handleNavigate('accueil')}
              badge={activeAnnouncementsCount > 0 ? `${activeAnnouncementsCount} Actifs` : undefined}
            />
            <UrgentAnnouncements announcements={announcements} />
          </div>
        )}

        {/* PAGE 4: NOTIFICATIONS & ALERTES */}
        {activePage === 'notifications' && (
          <div>
            <PageHeaderBanner
              title="Centre de Notifications & Alertes"
              category="Notifications"
              description="Historique des notifications officielles et paramétrage des alertes push et carillons sonores en direct."
              onBackToHome={() => handleNavigate('accueil')}
              badge={unreadNotificationsCount > 0 ? `${unreadNotificationsCount} Non lue(s)` : undefined}
            />
            <NotificationsSection
              notifications={notifications}
              onMarkAllAsRead={handleMarkAllNotificationsRead}
              onNavigateToAccueil={() => handleNavigate('accueil')}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
            />
          </div>
        )}

        {/* PAGE 5: ACTUALITÉS */}
        {activePage === 'actualites' && (
          <div>
            <PageHeaderBanner
              title="Actualités & Vie de l'Institut"
              category="Actualités"
              description="Découvrez les projets technologiques des élèves, les réalisations en atelier et les événements académiques."
              onBackToHome={() => handleNavigate('accueil')}
            />
            <NewsSection news={news} />
          </div>
        )}

        {/* PAGE 6: AGENDA & ÉVÉNEMENTS */}
        {activePage === 'evenements' && (
          <div>
            <PageHeaderBanner
              title="Agenda Scolaire & Calendrier des Examens"
              category="Agenda"
              description="Planning officiel des compositions harmonisées, périodes de révision et examens d'État (BAC / BT / BTS)."
              onBackToHome={() => handleNavigate('accueil')}
            />
            <EventsSection events={events} />
          </div>
        )}

        {/* PAGE 7: DOCUMENTS ET RÈGLEMENTS */}
        {activePage === 'documents' && (
          <div>
            <PageHeaderBanner
              title="Documents & Téléchargements Officiels"
              category="Documents"
              description="Téléchargez le règlement intérieur, les fiches d'inscription, les syllabus et les formulaires administratifs."
              onBackToHome={() => handleNavigate('accueil')}
            />
            <DocumentsSection documents={documents} />
          </div>
        )}

        {/* PAGE 8: GALERIE PHOTOS */}
        {activePage === 'galerie' && (
          <div>
            <PageHeaderBanner
              title="Galerie Photos des Ateliers & Campus"
              category="Galerie"
              description="Immersion visuelle au cœur de nos laboratoires spécialisés (F2, F4, F3), ateliers de pratique et cérémonies."
              onBackToHome={() => handleNavigate('accueil')}
            />
            <GallerySection gallery={gallery} />
          </div>
        )}

        {/* PAGE 9: CONTACT ET ACCÈS */}
        {activePage === 'contact' && (
          <div>
            <PageHeaderBanner
              title="Secrétariat, Contact & Accès Campus"
              category="Contact"
              description="Besoin d'un renseignement ou d'une attestation ? Contactez la direction ou déposez un message direct."
              onBackToHome={() => handleNavigate('accueil')}
            />
            <ContactSection settings={settings} />
          </div>
        )}

        {/* PAGE 10: PRÉSENTATION & FILIÈRES */}
        {activePage === 'presentation' && (
          <div>
            <PageHeaderBanner
              title="Présentation de l'Institut & Filières Techniques"
              category="Institut"
              description="Histoire, mission d'excellence pédagogique et présentation détaillée de nos 4 grands pôles de formation."
              onBackToHome={() => handleNavigate('accueil')}
            />
            <HeroPresentation
              settings={settings}
              announcements={announcements}
              publications={publications}
              onNavigate={handleNavigate}
            />
          </div>
        )}
      </main>

      {/* 3. FOOTER */}
      <Footer
        settings={settings}
        onNavigate={handleNavigate}
        onOpenAdmin={handleOpenAdmin}
        onOpenDocsSpec={() => setIsDocsModalOpen(true)}
      />

      {/* MOBILE STICKY BOTTOM DOCK (For Handheld Navigation Across Pages) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0D1F36]/95 backdrop-blur-md border-t border-blue-900/80 px-2 py-1.5 flex items-center justify-around text-slate-300 shadow-2xl">
        
        {/* Accueil */}
        <button
          onClick={() => handleNavigate('accueil')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-colors cursor-pointer ${
            activePage === 'accueil' ? 'text-[#F27D26] font-bold' : 'text-slate-300 hover:text-white'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Accueil</span>
        </button>

        {/* Alertes / Communiqués */}
        <button
          onClick={() => handleNavigate('communiques')}
          className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-colors cursor-pointer ${
            activePage === 'communiques' ? 'text-[#F27D26] font-bold' : 'text-slate-300 hover:text-white'
          }`}
        >
          <Megaphone className="w-5 h-5" />
          {activeAnnouncementsCount > 0 && (
            <span className="absolute top-0 right-2 w-4 h-4 bg-[#F27D26] text-white text-[9px] font-black rounded-full flex items-center justify-center">
              {activeAnnouncementsCount}
            </span>
          )}
          <span className="text-[10px] font-semibold mt-0.5">Alertes</span>
        </button>

        {/* Center Big Action: Notes & Bulletins */}
        <button
          onClick={() => handleNavigate('resultats')}
          className="flex flex-col items-center justify-center -mt-5 cursor-pointer"
        >
          <div className={`w-12 h-12 rounded-full bg-gradient-to-tr from-[#F27D26] to-orange-500 text-white flex items-center justify-center shadow-lg border-3 ${
            activePage === 'resultats' ? 'border-white scale-105' : 'border-[#0D1F36]'
          } active:scale-95 transition-transform`}>
            <FileSpreadsheet className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-extrabold text-[#F27D26] mt-0.5">Notes</span>
        </button>

        {/* Agenda */}
        <button
          onClick={() => handleNavigate('evenements')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-colors cursor-pointer ${
            activePage === 'evenements' ? 'text-[#F27D26] font-bold' : 'text-slate-300 hover:text-white'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Agenda</span>
        </button>

        {/* Notifs */}
        <button
          onClick={() => handleNavigate('notifications')}
          className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-colors cursor-pointer ${
            activePage === 'notifications' ? 'text-[#F27D26] font-bold' : 'text-slate-300 hover:text-white'
          }`}
        >
          <Bell className="w-5 h-5" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute top-0 right-2 w-4 h-4 bg-[#F27D26] text-white text-[9px] font-black rounded-full flex items-center justify-center">
              {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
            </span>
          )}
          <span className="text-[10px] font-semibold mt-0.5">Notifs</span>
        </button>
      </div>

      {/* Notification Center Modal (direct trigger if called) */}
      <NotificationModal
        isOpen={isNotificationModalOpen}
        onClose={() => setIsNotificationModalOpen(false)}
        notifications={notifications}
        onMarkAllAsRead={handleMarkAllNotificationsRead}
      />

      {/* Architecture V1 & Technical Specs Modal */}
      <ArchitectureDocsModal
        isOpen={isDocsModalOpen}
        onClose={() => setIsDocsModalOpen(false)}
      />
    </div>
  );
}
