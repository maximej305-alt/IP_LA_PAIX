export type NewsStatus = 'draft' | 'scheduled' | 'published' | 'archived';

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImage: string;
  category: 'Académique' | 'Technique' | 'Vie Scolaire' | 'Événements' | 'Partenariats' | 'Général';
  author: string;
  authorRole: string;
  publishedAt: string;
  scheduledAt?: string;
  status: NewsStatus;
  views: number;
}

export type AnnouncementPriority = 'information' | 'important' | 'urgent';

export interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: AnnouncementPriority;
  publishedAt: string;
  expiresAt?: string;
  isActive: boolean;
  targetAudience?: 'Tous' | 'Élèves' | 'Parents' | 'Enseignants';
}

export type EventCategory = 
  | 'compositions'
  | 'examens'
  | 'semaine_technique'
  | 'reunions'
  | 'competitions'
  | 'ceremonies'
  | 'vacances'
  | 'autre';

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  date: string; // YYYY-MM-DD
  endDate?: string;
  time: string;
  location: string;
  image?: string;
  isImportant?: boolean;
}

export type DocumentCategory = 
  | 'reglements'
  | 'calendriers'
  | 'notes'
  | 'programmes'
  | 'formulaires'
  | 'bulletins';

export interface SchoolDocument {
  id: string;
  title: string;
  category: DocumentCategory;
  fileFormat: 'pdf' | 'xlsx' | 'docx' | 'zip';
  fileSize: string;
  description: string;
  uploadedAt: string;
  downloadUrl: string;
  isArchived: boolean;
  downloadsCount: number;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption?: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  description: string;
  date: string;
  coverImage: string;
  photos: GalleryPhoto[];
}

export interface ClassItem {
  id: string;
  name: string; // e.g. "F2", "A4", "D", "G2"
  series?: string; // e.g. "Électronique", "Littéraire", "Scientifique"
}

export interface LevelItem {
  id: string;
  name: string; // e.g. "Seconde", "Première", "Terminale", "BTS 1", "BTS 2"
  code: string;
  classes: ClassItem[];
}

export interface StudentResultRecord {
  id: string;
  fullName: string;
  normalizedName: string;
  levelName: string;
  className: string;
  generalAverage: number;
  rank: string;
  decision: 'ADMIS' | 'AJOURNÉ' | 'TABLEAU D\'HONNEUR' | 'RÉUSSITE' | 'EN ATTENTE' | string;
  rawDetails?: Record<string, string | number>;
}

export interface ResultPublication {
  id: string;
  title: string; // e.g. "Résultats du 1er Trimestre 2026-2027"
  academicYear: string; // e.g. "2026-2027"
  term: '1er Trimestre' | '2ème Trimestre' | '3ème Trimestre' | '1er Semestre' | '2ème Semestre' | 'Examen Blanc' | 'Annuel';
  levelId: string; // Level ID or 'ALL'
  classId: string; // Class ID or 'ALL'
  scheduledPublishDate?: string; // ISO string for future release
  isPublished: boolean;
  allowOriginalDownload: boolean;
  originalFileName: string;
  fileSize: string;
  fileData?: string; // Base64 or cached raw content
  parsedStudentsCount: number;
  sheetsList: string[];
  createdAt: string;
  uploadedBy: string;
}

export type AdminRole = 'ADMIN' | 'EDITOR';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  avatar?: string;
  lastLogin?: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  body: string;
  priority: 'information' | 'important' | 'urgent';
  timestamp: string;
  link?: string;
  isRead?: boolean;
}

export interface SchoolSettings {
  name: string;
  acronym: string;
  slogan: string;
  motto: string;
  directorName: string;
  directorTitle: string;
  directorWord: string;
  directorPhoto: string;
  address: string;
  phone: string;
  email: string;
  bp: string;
  city: string;
  country: string;
  openingHours: string;
  stats: {
    studentsCount: number;
    successRate: number;
    teachersCount: number;
    laboratoriesCount: number;
  };
  levels: LevelItem[];
}
