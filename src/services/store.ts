import { 
  NewsItem, 
  Announcement, 
  SchoolEvent, 
  SchoolDocument, 
  GalleryAlbum, 
  ResultPublication, 
  StudentResultRecord, 
  AdminUser, 
  SchoolSettings,
  LevelItem,
  SystemNotification
} from '../types';
import { createSampleSchoolExcelBuffer, parseExcelWorkbook } from './excelParser';

const STORAGE_KEYS = {
  SETTINGS: 'ipp_settings_v1',
  NEWS: 'ipp_news_v1',
  ANNOUNCEMENTS: 'ipp_announcements_v1',
  EVENTS: 'ipp_events_v1',
  DOCUMENTS: 'ipp_documents_v1',
  GALLERY: 'ipp_gallery_v1',
  PUBLICATIONS: 'ipp_publications_v1',
  STUDENT_CACHE: 'ipp_student_results_cache_v1',
  NOTIFICATIONS: 'ipp_notifications_v1',
  USERS: 'ipp_admin_users_v1',
  SESSION: 'ipp_admin_session_v1',
};

// Initial default configuration for Institut Polytechnique LA PAIX
export const DEFAULT_SETTINGS: SchoolSettings = {
  name: 'Institut Polytechnique LA PAIX',
  acronym: 'IPP',
  slogan: 'L\'Excellence Technique et Humaine au Service de l\'Avenir',
  motto: 'Discipline • Savoir • Innovation • Paix',
  directorName: 'Dr. Patrice G. KOUAMÉ',
  directorTitle: 'Directeur Général de l\'IPP',
  directorWord: 'Bienvenue sur le portail institutionnel de l\'Institut Polytechnique LA PAIX. Notre mission fondamentale est d\'offrir un enseignement secondaire et supérieur technique d\'élite, combinant rigueur scientifique, maîtrise pratique des technologies industrielles et valeurs citoyennes. Nous mettons ce portail numérique à la disposition de toute notre communauté éducative pour une transparence totale de l\'information et des résultats scolaires.',
  directorPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  address: 'Boulevard de l\'Excellence, Zone Académique Nord',
  phone: '+225 27 22 40 88 00 / +225 07 08 09 10 11',
  email: 'contact@ipp-polytechnique.edu',
  bp: 'BP 1852 Abidjan 01',
  city: 'Abidjan',
  country: 'Côte d\'Ivoire',
  openingHours: 'Du Lundi au Vendredi : 07h30 - 17h30 | Samedi : 08h00 - 12h00',
  stats: {
    studentsCount: 1450,
    successRate: 98.4,
    teachersCount: 78,
    laboratoriesCount: 12,
  },
  levels: [
    {
      id: 'seconde',
      name: 'Seconde',
      code: '2NDE',
      classes: [
        { id: '2nde-a4', name: '2nde A4', series: 'Littéraire' },
        { id: '2nde-c', name: '2nde C', series: 'Scientifique' },
        { id: '2nde-f1', name: '2nde F1', series: 'Construction Mécanique' },
        { id: '2nde-f2', name: '2nde F2', series: 'Électronique' },
        { id: '2nde-f3', name: '2nde F3', series: 'Électrotechnique' },
        { id: '2nde-f4', name: '2nde F4', series: 'Génie Civil & Bâtiment' },
        { id: '2nde-g2', name: '2nde G2', series: 'Comptabilité & Gestion' },
      ],
    },
    {
      id: 'premiere',
      name: 'Première',
      code: '1ERE',
      classes: [
        { id: '1ere-a4', name: '1ère A4', series: 'Littéraire' },
        { id: '1ere-d', name: '1ère D', series: 'Sciences Expérimentales' },
        { id: '1ere-c', name: '1ère C', series: 'Mathématiques & Physique' },
        { id: '1ere-f1', name: '1ère F1', series: 'Génie Mécanique' },
        { id: '1ere-f2', name: '1ère F2', series: 'Électronique & Automatisme' },
        { id: '1ere-f3', name: '1ère F3', series: 'Électrotechnique' },
        { id: '1ere-f4', name: '1ère F4', series: 'Bâtiment & Travaux Publics' },
        { id: '1ere-g2', name: '1ère G2', series: 'Sciences de Gestion' },
      ],
    },
    {
      id: 'terminale',
      name: 'Terminale',
      code: 'TLE',
      classes: [
        { id: 'tle-a4', name: 'Terminale A4', series: 'Littérature & Philosophie' },
        { id: 'tle-d', name: 'Terminale D', series: 'Sciences de la Nature' },
        { id: 'tle-c', name: 'Terminale C', series: 'Mathématiques & Sciences Physiques' },
        { id: 'tle-f1', name: 'Terminale F1', series: 'Fabrication Mécanique' },
        { id: 'tle-f2', name: 'Terminale F2', series: 'Électronique Industrielle' },
        { id: 'tle-f3', name: 'Terminale F3', series: 'Électrotechnique & Énergie' },
        { id: 'tle-f4', name: 'Terminale F4', series: 'Génie Civil' },
        { id: 'tle-g2', name: 'Terminale G2', series: 'Comptabilité & Finance' },
      ],
    },
    {
      id: 'superieur',
      name: 'Enseignement Supérieur (BTS)',
      code: 'BTS',
      classes: [
        { id: 'bts-ida', name: 'BTS Informatique Développeur d\'Application', series: 'Numérique' },
        { id: 'bts-rit', name: 'BTS Réseaux Informatiques & Télécoms', series: 'Télécoms' },
        { id: 'bts-el', name: 'BTS Électrotechnique', series: 'Énergie' },
        { id: 'bts-bat', name: 'BTS Bâtiment', series: 'Génie Civil' },
      ],
    },
  ],
};

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Début des Compositions Harmoniques du 1er Trimestre',
    content: 'Les épreuves écrites et pratiques de composition du premier trimestre débuteront officiellement ce lundi dès 07h45 précises. La présence de tous les élèves munis de leur carte d\'identité scolaire est rigoureusement obligatoire.',
    priority: 'urgent',
    publishedAt: '2026-08-26T08:00:00Z',
    isActive: true,
    targetAudience: 'Tous',
  },
  {
    id: 'ann-2',
    title: 'Grande Réunion Générale du Comité des Parents d\'Élèves',
    content: 'La Direction Générale et le bureau de l\'Association des Parents d\'Élèves invitent l\'ensemble des parents et tuteurs légaux à la session plénière d\'orientation qui se tiendra ce samedi à 09h00 dans l\'Amphithéâtre Central.',
    priority: 'important',
    publishedAt: '2026-08-25T14:30:00Z',
    isActive: true,
    targetAudience: 'Parents',
  },
  {
    id: 'ann-3',
    title: 'Disponibilité des Fiches de Travaux Pratiques en Laboratoire',
    content: 'Les fiches de sécurité et protocoles de travaux pratiques pour les séries F1, F2, F3 et F4 sont désormais téléchargeables dans l\'Espace Documents officiel.',
    priority: 'information',
    publishedAt: '2026-08-22T10:00:00Z',
    isActive: true,
    targetAudience: 'Élèves',
  },
];

const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'L\'IPP triomphe au Concours National d\'Excellence en Robotique & Automatisme',
    slug: 'ipp-triomphe-concours-robotique',
    summary: 'L\'équipe des élèves de Terminale F2 a remporté le premier prix national avec son projet de système d\'irrigation solaire automatisé.',
    content: `L'Institut Polytechnique LA PAIX confirme son statut de pôle d'excellence technologique. Ce weekend lors de la finale du Concours National d'Innovation et de Robotique, les élèves de la section Terminale F2 (Électronique & Automatisme), encadrés par le Pr. Yao et l'ingénieur Konan, ont séduit le jury d'experts industriels.

Leur prototype novateur combine capteurs d'humidité du sol basse consommation, microcontrôleur programmable et panneaux photovoltaïques à haut rendement. Ce succès met en valeur l'apprentissage pragmatique dispensé dans les ateliers de l'établissement.`,
    coverImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    category: 'Technique',
    author: 'Direction Pédagogique',
    authorRole: 'Directeur des Études',
    publishedAt: '2026-08-24T10:00:00Z',
    status: 'published',
    views: 842,
  },
  {
    id: 'news-2',
    title: 'Inauguration du Nouveau Laboratoire de Génie Civil & Topographie',
    slug: 'inauguration-laboratoire-genie-civil',
    summary: 'Un équipement de pointe intégrant stations totales numériques et bancs d\'essais pour les élèves des séries F4 et BTS Bâtiment.',
    content: `Afin de garantir une formation en phase avec les exigences des grands chantiers d'infrastructure, l'IPP vient de finaliser l'aménagement complet de son nouveau laboratoire de Génie Civil.

Grâce aux investissements de la rentrée, les étudiants bénéficient désormais d'équipements de topométrie de dernière génération, de logiciels de modélisation 3D (BIM) et de presses hydrauliques d'écrasement du béton pour les essais de résistance des matériaux.`,
    coverImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    category: 'Académique',
    author: 'Département Génie Civil',
    authorRole: 'Chef de Département F4',
    publishedAt: '2026-08-20T09:15:00Z',
    status: 'published',
    views: 615,
  },
  {
    id: 'news-3',
    title: 'Immersion en Entreprise : Partenariat Stratégique avec les Industriels de la Zone Nord',
    slug: 'partenariat-entreprises-industrielles',
    summary: 'Signature d\'une convention de stages et de parrainage pour les promotions 2026-2027.',
    content: `L'Institut Polytechnique LA PAIX a signé ce mercredi un protocole d'accord majeur avec un consortium de 14 entreprises industrielles partenaires.

Cette convention garantit des stages d'immersion pratique à tous les élèves des séries industrielles (F1, F2, F3, F4) et facilite l'insertion directe de nos diplômés du BTS sur le marché de l'emploi.`,
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    category: 'Partenariats',
    author: 'Service des Relations Extérieures',
    authorRole: 'Responsable des Stages',
    publishedAt: '2026-08-16T15:00:00Z',
    status: 'published',
    views: 420,
  },
];

const INITIAL_EVENTS: SchoolEvent[] = [
  {
    id: 'evt-1',
    title: 'Compositions Écrites & Pratiques du 1er Trimestre',
    description: 'Évaluations trimestrielles obligatoires pour toutes les classes du secondaire technique et tertiaire.',
    category: 'compositions',
    date: '2026-09-01',
    endDate: '2026-09-05',
    time: '07h30 - 16h30',
    location: 'Salles d\'examen & Ateliers Techniques',
    isImportant: true,
  },
  {
    id: 'evt-2',
    title: 'Semaine Technique & Journées Portes Ouvertes 2026',
    description: 'Exposition des réalisations des élèves, démonstrations d\'ateliers, rencontres avec les entreprises partenaires.',
    category: 'semaine_technique',
    date: '2026-10-14',
    endDate: '2026-10-17',
    time: '08h30 - 17h00',
    location: 'Campus Principal IPP - Esplanade & Ateliers',
    isImportant: true,
  },
  {
    id: 'evt-3',
    title: 'Session des Examens Blancs Régionaux (BAC & BT)',
    description: 'Préparation intensive dans les conditions réelles des examens officiels du Baccalauréat Technique et du Brevet de Technicien.',
    category: 'examens',
    date: '2026-11-20',
    endDate: '2026-11-24',
    time: '07h45 - 17h00',
    location: 'Centres d\'examens IPP',
    isImportant: false,
  },
  {
    id: 'evt-4',
    title: 'Tournoi Inter-Établissements de Football & Volley-Ball',
    description: 'Journée sportive et citoyenne sous le signe de la fraternité et du fair-play.',
    category: 'competitions',
    date: '2026-12-05',
    time: '14h00 - 18h30',
    location: 'Complexe Sportif de l\'IPP',
    isImportant: false,
  },
];

const INITIAL_DOCUMENTS: SchoolDocument[] = [
  {
    id: 'doc-1',
    title: 'Règlement Intérieur Officiel de l\'IPP (Année Scolaire 2026-2027)',
    category: 'reglements',
    fileFormat: 'pdf',
    fileSize: '1.4 Mo',
    description: 'Charte de discipline, horaires des ateliers, code vestimentaire et droits des élèves.',
    uploadedAt: '2026-08-15',
    downloadUrl: '#',
    isArchived: false,
    downloadsCount: 1250,
  },
  {
    id: 'doc-2',
    title: 'Calendrier Officiel des Évaluations & Découpage Trimestriel',
    category: 'calendriers',
    fileFormat: 'pdf',
    fileSize: '850 Ko',
    description: 'Dates des devoirs surveillés, compositions, vacances et conseils de classe.',
    uploadedAt: '2026-08-18',
    downloadUrl: '#',
    isArchived: false,
    downloadsCount: 890,
  },
  {
    id: 'doc-3',
    title: 'Guide des Filières Techniques & Débouchés Professionnels (F1, F2, F3, F4, G2)',
    category: 'programmes',
    fileFormat: 'pdf',
    fileSize: '2.8 Mo',
    description: 'Détail complet des coefficients, matières professionnelles et perspectives de carrière.',
    uploadedAt: '2026-08-10',
    downloadUrl: '#',
    isArchived: false,
    downloadsCount: 740,
  },
  {
    id: 'doc-4',
    title: 'Formulaire de Demande de Stage en Entreprise & Fiche d\'Évaluation',
    category: 'formulaires',
    fileFormat: 'docx',
    fileSize: '320 Ko',
    description: 'Document obligatoire à faire viser par l\'entreprise d\'accueil avant validation du stage.',
    uploadedAt: '2026-08-20',
    downloadUrl: '#',
    isArchived: false,
    downloadsCount: 512,
  },
];

const INITIAL_GALLERY: GalleryAlbum[] = [
  {
    id: 'gal-1',
    title: 'Semaine Technique & Projets des Ateliers',
    description: 'Démonstrations des maquettes de domotique, circuits imprimés et bancs de génie civil réalisés par les élèves.',
    date: 'Mai 2026',
    coverImage: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
    photos: [
      { id: 'p1', url: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80', caption: 'Atelier Électronique F2 : Programmation de microcontrôleurs' },
      { id: 'p2', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80', caption: 'Test du bras robotique conçu par les élèves de Terminale' },
      { id: 'p3', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80', caption: 'Atelier Génie Civil : Coulage d\'éprouvettes de béton' },
    ],
  },
  {
    id: 'gal-2',
    title: 'Cérémonie Solennelle de Remise des Prix d\'Excellence',
    description: 'Hommage aux meilleurs majors de promotion et remise des bourses d\'études par la Direction.',
    date: 'Juillet 2026',
    coverImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    photos: [
      { id: 'p4', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80', caption: 'Les lauréats du Tableau d\'Honneur avec la Direction' },
      { id: 'p5', url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80', caption: 'Allocution du Directeur Général Dr. Patrice Kouamé' },
    ],
  },
];

const INITIAL_USERS: AdminUser[] = [
  {
    id: 'usr-1',
    name: 'Patrice KOUAMÉ (Directeur)',
    email: 'admin@ipp-polytechnique.edu',
    role: 'ADMIN',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    lastLogin: '2026-08-27T08:30:00Z',
  },
  {
    id: 'usr-2',
    name: 'Secrétariat Pédagogique',
    email: 'editeur@ipp-polytechnique.edu',
    role: 'EDITOR',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    lastLogin: '2026-08-26T16:10:00Z',
  },
];

export class SchoolDataStore {
  // Load settings
  public getSettings(): SchoolSettings {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return DEFAULT_SETTINGS;
      if (!Array.isArray(parsed.levels)) {
        parsed.levels = DEFAULT_SETTINGS.levels;
      }
      return parsed;
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  public getSchoolSettings(): SchoolSettings {
    return this.getSettings();
  }

  public saveSettings(settings: SchoolSettings): void {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }

  public saveSchoolSettings(settings: SchoolSettings): void {
    this.saveSettings(settings);
  }

  public getLevels(): LevelItem[] {
    const settings = this.getSettings();
    return Array.isArray(settings.levels) && settings.levels.length > 0
      ? settings.levels
      : DEFAULT_SETTINGS.levels;
  }

  public saveLevels(levels: LevelItem[]): void {
    const settings = this.getSettings();
    settings.levels = levels;
    this.saveSettings(settings);
  }

  // News
  public getNews(): NewsItem[] {
    const raw = localStorage.getItem(STORAGE_KEYS.NEWS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(INITIAL_NEWS));
      return INITIAL_NEWS;
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : INITIAL_NEWS;
    } catch {
      return INITIAL_NEWS;
    }
  }

  public saveNews(news: NewsItem[]): void {
    localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(news));
  }

  // Announcements
  public getAnnouncements(): Announcement[] {
    const raw = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(INITIAL_ANNOUNCEMENTS));
      return INITIAL_ANNOUNCEMENTS;
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : INITIAL_ANNOUNCEMENTS;
    } catch {
      return INITIAL_ANNOUNCEMENTS;
    }
  }

  public saveAnnouncements(announcements: Announcement[]): void {
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
  }

  // Events
  public getEvents(): SchoolEvent[] {
    const raw = localStorage.getItem(STORAGE_KEYS.EVENTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(INITIAL_EVENTS));
      return INITIAL_EVENTS;
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : INITIAL_EVENTS;
    } catch {
      return INITIAL_EVENTS;
    }
  }

  public saveEvents(events: SchoolEvent[]): void {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  }

  // Documents
  public getDocuments(): SchoolDocument[] {
    const raw = localStorage.getItem(STORAGE_KEYS.DOCUMENTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(INITIAL_DOCUMENTS));
      return INITIAL_DOCUMENTS;
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : INITIAL_DOCUMENTS;
    } catch {
      return INITIAL_DOCUMENTS;
    }
  }

  public saveDocuments(docs: SchoolDocument[]): void {
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(docs));
  }

  // Gallery
  public getGallery(): GalleryAlbum[] {
    const raw = localStorage.getItem(STORAGE_KEYS.GALLERY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(INITIAL_GALLERY));
      return INITIAL_GALLERY;
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : INITIAL_GALLERY;
    } catch {
      return INITIAL_GALLERY;
    }
  }

  public saveGallery(gallery: GalleryAlbum[]): void {
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(gallery));
  }

  // Result Publications & Student parsing cache
  public getPublications(): ResultPublication[] {
    const raw = localStorage.getItem(STORAGE_KEYS.PUBLICATIONS);
    if (!raw) {
      // Seed default active publication with parsed results for Terminale F2 Asima Gossan Soradéo
      this.initDefaultPublication();
      const afterInit = localStorage.getItem(STORAGE_KEYS.PUBLICATIONS);
      if (afterInit) {
        try {
          const parsed = JSON.parse(afterInit);
          if (Array.isArray(parsed)) return parsed;
        } catch {
          // fallback
        }
      }
      return [];
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public savePublications(pubs: ResultPublication[]): void {
    localStorage.setItem(STORAGE_KEYS.PUBLICATIONS, JSON.stringify(pubs));
  }

  public getParsedStudentsCache(publicationId: string): StudentResultRecord[] {
    const key = `${STORAGE_KEYS.STUDENT_CACHE}_${publicationId}`;
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public saveParsedStudentsCache(publicationId: string, students: StudentResultRecord[]): void {
    const key = `${STORAGE_KEYS.STUDENT_CACHE}_${publicationId}`;
    localStorage.setItem(key, JSON.stringify(students));
  }

  // Notifications
  public getNotifications(): SystemNotification[] {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public saveNotification(notif: SystemNotification): void {
    const notifs = this.getNotifications();
    const updated = [notif, ...notifs].slice(0, 50); // Keep last 50
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  }

  // Admin Auth Session
  public getCurrentUser(): AdminUser | null {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  public setCurrentUser(user: AdminUser | null): void {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  }

  public getAdminUsers(): AdminUser[] {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
      return INITIAL_USERS;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return INITIAL_USERS;
    }
  }

  // Initialize Default Publication
  private initDefaultPublication(): void {
    const sampleBuffer = createSampleSchoolExcelBuffer();
    const parsed = parseExcelWorkbook(sampleBuffer.buffer, 'Terminale F2', 'Terminale');

    // Future scheduled date in 2 days for the second publication demo
    const futureDate = new Date(Date.now() + (2 * 24 * 3600 + 13 * 3600 + 27 * 60) * 1000).toISOString();

    const pubs: ResultPublication[] = [
      {
        id: 'pub-trim-1-2026',
        title: 'Bulletins Officiels du 1er Trimestre',
        academicYear: '2026-2027',
        term: '1er Trimestre',
        levelId: 'ALL',
        classId: 'ALL',
        isPublished: true,
        allowOriginalDownload: true,
        originalFileName: 'BULLETINS_IPP_2026_2027.xlsx',
        fileSize: '42.5 Ko',
        parsedStudentsCount: parsed.totalCount,
        sheetsList: parsed.sheets,
        createdAt: '2026-08-20T10:00:00Z',
        uploadedBy: 'Secrétariat Général IPP',
      },
      {
        id: 'pub-exam-blanc-2026',
        title: 'Résultats des Examens Blancs Spéciaux (BAC & BT)',
        academicYear: '2026-2027',
        term: 'Examen Blanc',
        levelId: 'terminale',
        classId: 'ALL',
        scheduledPublishDate: futureDate,
        isPublished: false,
        allowOriginalDownload: false,
        originalFileName: 'EXAMENS_BLANCS_SERIES_TECHNIQUES_2026.xlsx',
        fileSize: '38.0 Ko',
        parsedStudentsCount: 45,
        sheetsList: ['Tle F1', 'Tle F2', 'Tle F3', 'Tle F4'],
        createdAt: '2026-08-26T14:00:00Z',
        uploadedBy: 'Direction des Examens IPP',
      },
    ];

    localStorage.setItem(STORAGE_KEYS.PUBLICATIONS, JSON.stringify(pubs));
    if (parsed.success && parsed.students.length > 0) {
      this.saveParsedStudentsCache('pub-trim-1-2026', parsed.students);
    }
  }

  // Reset demo data to factory defaults
  public resetToFactory(): void {
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    localStorage.removeItem(STORAGE_KEYS.NEWS);
    localStorage.removeItem(STORAGE_KEYS.ANNOUNCEMENTS);
    localStorage.removeItem(STORAGE_KEYS.EVENTS);
    localStorage.removeItem(STORAGE_KEYS.DOCUMENTS);
    localStorage.removeItem(STORAGE_KEYS.GALLERY);
    localStorage.removeItem(STORAGE_KEYS.PUBLICATIONS);
    localStorage.removeItem(STORAGE_KEYS.USERS);
    localStorage.removeItem(STORAGE_KEYS.NOTIFICATIONS);
    this.initDefaultPublication();
  }
}

export const dataStore = new SchoolDataStore();
