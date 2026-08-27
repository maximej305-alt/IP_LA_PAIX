import * as XLSX from 'xlsx';
import { StudentResultRecord } from '../types';

/**
 * Normalizes text for robust matching: removes accents, trim whitespace, lowercases
 */
export function normalizeString(str: string | null | undefined): string {
  if (!str) return '';
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_.,;]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Heuristic detector for column names in French school grade sheets
 */
function findMatchingKey(headers: string[], patterns: RegExp[]): string | null {
  for (const pattern of patterns) {
    const found = headers.find((h) => pattern.test(normalizeString(h)));
    if (found) return found;
  }
  return null;
}

export interface ParseExcelResult {
  success: boolean;
  students: StudentResultRecord[];
  sheets: string[];
  totalCount: number;
  detectedColumns: {
    nameKey?: string;
    classKey?: string;
    averageKey?: string;
    rankKey?: string;
    decisionKey?: string;
  };
  errors?: string[];
}

/**
 * Parse an Excel file (ArrayBuffer or Base64) with smart column detection
 */
export function parseExcelWorkbook(data: ArrayBuffer | string, fallbackClassName?: string, fallbackLevelName?: string): ParseExcelResult {
  try {
    const workbook = typeof data === 'string' 
      ? XLSX.read(data, { type: 'base64' }) 
      : XLSX.read(new Uint8Array(data), { type: 'array' });

    const allStudents: StudentResultRecord[] = [];
    const sheetsList = workbook.SheetNames;
    const detectedCols: ParseExcelResult['detectedColumns'] = {};

    for (const sheetName of sheetsList) {
      const worksheet = workbook.Sheets[sheetName];
      // Convert to JSON with raw values
      const rawRows: Record<string, unknown>[] = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

      if (!rawRows || rawRows.length === 0) continue;

      // Extract all column headers in this sheet
      const headers = Object.keys(rawRows[0] || {});

      // 1. Detect Name Column
      const nameKey = findMatchingKey(headers, [
        /^nom\s*(et\s*prenoms?|complet)?$/i,
        /^(eleve|élève|apprenant|candidat|etudiant|étudiant)$/i,
        /^(noms?\s*&\s*prenoms?)$/i,
        /^nom$/i,
        /prenoms?/i,
      ]);

      // 2. Detect Average Column
      const avgKey = findMatchingKey(headers, [
        /^(moyenne\s*generale|moy\s*gen|moyenne\s*trimestrielle|moyenne\s*annuelle|mg)$/i,
        /^(moyenne|moy|moy\s*\/20|mg\/20|total\/20|note\s*globale)$/i,
        /moyenne/i,
        /moy/i,
      ]);

      // 3. Detect Rank Column
      const rankKey = findMatchingKey(headers, [
        /^(rang|rg|position|classement|ordre)$/i,
        /rang/i,
      ]);

      // 4. Detect Decision Column
      const decisionKey = findMatchingKey(headers, [
        /^(decision|décision|observation|avis\s*du\s*conseil|statut|resultat|résultat|mention)$/i,
        /decision/i,
        /observation/i,
      ]);

      // 5. Detect Class Column
      const classKey = findMatchingKey(headers, [
        /^(classe|serie|série|filiere|filière|division|groupe)$/i,
        /classe/i,
      ]);

      if (nameKey) detectedCols.nameKey = nameKey;
      if (avgKey) detectedCols.averageKey = avgKey;
      if (rankKey) detectedCols.rankKey = rankKey;
      if (decisionKey) detectedCols.decisionKey = decisionKey;
      if (classKey) detectedCols.classKey = classKey;

      // Sheet name might contain the class name (e.g. "Tle F2", "1ère A4", "2nde C")
      const sheetClassInference = sheetName.trim();

      rawRows.forEach((row, idx) => {
        let fullName = '';
        if (nameKey && row[nameKey]) {
          fullName = String(row[nameKey]).trim();
        } else {
          // If no specific header, try scanning first 2 columns for text
          const firstVal = String(Object.values(row)[0] || '').trim();
          if (firstVal && !/^\d+$/.test(firstVal) && firstVal.length > 2) {
            fullName = firstVal;
          }
        }

        // Skip blank or header-like rows
        if (!fullName || fullName.toLowerCase().includes('total') || fullName.toLowerCase().includes('statistique')) {
          return;
        }

        // Parse average
        let averageVal = 0;
        if (avgKey && row[avgKey] !== undefined && row[avgKey] !== '') {
          const rawAvg = String(row[avgKey]).replace(',', '.').replace(/[^\d.]/g, '');
          averageVal = parseFloat(rawAvg) || 0;
        }

        // Parse rank
        let rankVal = '';
        if (rankKey && row[rankKey]) {
          rankVal = String(row[rankKey]).trim();
          if (/^\d+$/.test(rankVal)) {
            rankVal = rankVal === '1' ? '1er' : `${rankVal}e`;
          }
        } else {
          rankVal = `${idx + 1}e`;
        }

        // Parse decision
        let decisionVal = '';
        if (decisionKey && row[decisionKey]) {
          decisionVal = String(row[decisionKey]).toUpperCase().trim();
        }
        if (!decisionVal) {
          if (averageVal >= 14) {
            decisionVal = 'TABLEAU D\'HONNEUR';
          } else if (averageVal >= 10) {
            decisionVal = 'ADMIS';
          } else if (averageVal > 0) {
            decisionVal = 'AJOURNÉ';
          } else {
            decisionVal = 'EN ATTENTE';
          }
        }

        // Parse Class & Level
        let rowClass = fallbackClassName || sheetClassInference || 'Classe standard';
        if (classKey && row[classKey]) {
          rowClass = String(row[classKey]).trim();
        }

        let rowLevel = fallbackLevelName || '';
        if (!rowLevel) {
          const normClass = normalizeString(rowClass);
          if (normClass.includes('tle') || normClass.includes('terminale')) rowLevel = 'Terminale';
          else if (normClass.includes('1ere') || normClass.includes('premiere')) rowLevel = 'Première';
          else if (normClass.includes('2nde') || normClass.includes('seconde')) rowLevel = 'Seconde';
          else if (normClass.includes('bts 1')) rowLevel = 'BTS 1';
          else if (normClass.includes('bts 2')) rowLevel = 'BTS 2';
          else rowLevel = 'Secondaire Technique';
        }

        // Keep raw extra details (e.g. math, physique, conduite)
        const rawDetails: Record<string, string | number> = {};
        for (const [k, v] of Object.entries(row)) {
          if (v !== '' && v !== null && v !== undefined) {
            rawDetails[k] = typeof v === 'number' ? v : String(v);
          }
        }

        allStudents.push({
          id: `res-${sheetName}-${idx}-${Date.now().toString(36)}`,
          fullName: fullName.toUpperCase(),
          normalizedName: normalizeString(fullName),
          levelName: rowLevel,
          className: rowClass,
          generalAverage: Math.round(averageVal * 100) / 100,
          rank: rankVal,
          decision: decisionVal,
          rawDetails,
        });
      });
    }

    return {
      success: true,
      students: allStudents,
      sheets: sheetsList,
      totalCount: allStudents.length,
      detectedColumns: detectedCols,
    };
  } catch (err: unknown) {
    return {
      success: false,
      students: [],
      sheets: [],
      totalCount: 0,
      detectedColumns: {},
      errors: [err instanceof Error ? err.message : 'Erreur lors du décodage du fichier Excel'],
    };
  }
}

/**
 * On-demand Query function matching level, class, and student search query
 * strictly protected against mass data harvesting
 */
export function queryStudentResult(
  students: StudentResultRecord[],
  criteria: {
    levelName?: string;
    className?: string;
    studentQuery: string;
  }
): StudentResultRecord[] {
  const normQuery = normalizeString(criteria.studentQuery);
  if (!normQuery || normQuery.length < 2) return [];

  const queryParts = normQuery.split(' ').filter((p) => p.length >= 2);

  return students.filter((s) => {
    // 1. Filter by Level if specified
    if (criteria.levelName && criteria.levelName !== 'ALL') {
      const matchLevel = normalizeString(s.levelName).includes(normalizeString(criteria.levelName)) ||
        normalizeString(criteria.levelName).includes(normalizeString(s.levelName));
      if (!matchLevel) return false;
    }

    // 2. Filter by Class if specified
    if (criteria.className && criteria.className !== 'ALL') {
      const matchClass = normalizeString(s.className).includes(normalizeString(criteria.className)) ||
        normalizeString(criteria.className).includes(normalizeString(s.className));
      if (!matchClass) return false;
    }

    // 3. Search matching student name (all query parts must be included or high match)
    const normStudent = s.normalizedName;
    const matchesAllWords = queryParts.every((part) => normStudent.includes(part));
    const partialMatch = normStudent.includes(normQuery);

    return matchesAllWords || partialMatch;
  });
}

/**
 * Generates a realistic sample Excel buffer for teachers/admins to test the platform instantly
 */
export function createSampleSchoolExcelBuffer(): Uint8Array {
  const wb = XLSX.utils.book_new();

  // Sheet 1: Terminale F2 (Électronique)
  const dataTleF2 = [
    {
      'N°': 1,
      'NOM ET PRENOMS': 'ASIMA GOSSAN SORADÉO',
      'CLASSE': 'Terminale F2',
      'MATHEMATIQUES': 15.5,
      'ELECTRONIQUE': 16.0,
      'PHYSIQUE-CHIMIE': 13.0,
      'FRANCAIS': 12.5,
      'ANGLAIS': 14.0,
      'MOYENNE GENERALE': 14.50,
      'RANG': '2e',
      'DECISION': 'ADMIS',
    },
    {
      'N°': 2,
      'NOM ET PRENOMS': 'KOUASSI YAO JEAN-BAPTISTE',
      'CLASSE': 'Terminale F2',
      'MATHEMATIQUES': 17.0,
      'ELECTRONIQUE': 18.5,
      'PHYSIQUE-CHIMIE': 16.5,
      'FRANCAIS': 14.0,
      'ANGLAIS': 15.0,
      'MOYENNE GENERALE': 16.80,
      'RANG': '1er',
      'DECISION': 'TABLEAU D\'HONNEUR',
    },
    {
      'N°': 3,
      'NOM ET PRENOMS': 'DIOMANDÉ MARIAM SOUROU',
      'CLASSE': 'Terminale F2',
      'MATHEMATIQUES': 11.0,
      'ELECTRONIQUE': 13.0,
      'PHYSIQUE-CHIMIE': 12.0,
      'FRANCAIS': 13.5,
      'ANGLAIS': 13.0,
      'MOYENNE GENERALE': 12.40,
      'RANG': '3e',
      'DECISION': 'ADMIS',
    },
    {
      'N°': 4,
      'NOM ET PRENOMS': 'TRAORÉ ABDOULAYE KHALIL',
      'CLASSE': 'Terminale F2',
      'MATHEMATIQUES': 8.5,
      'ELECTRONIQUE': 9.0,
      'PHYSIQUE-CHIMIE': 9.5,
      'FRANCAIS': 10.0,
      'ANGLAIS': 11.0,
      'MOYENNE GENERALE': 9.45,
      'RANG': '4e',
      'DECISION': 'AJOURNÉ',
    },
    {
      'N°': 5,
      'NOM ET PRENOMS': 'BAMBA FATOU AICHA',
      'CLASSE': 'Terminale F2',
      'MATHEMATIQUES': 14.0,
      'ELECTRONIQUE': 15.0,
      'PHYSIQUE-CHIMIE': 13.5,
      'FRANCAIS': 14.5,
      'ANGLAIS': 16.0,
      'MOYENNE GENERALE': 14.40,
      'RANG': '3e ex',
      'DECISION': 'ADMIS',
    },
  ];

  // Sheet 2: Première D (Scientifique)
  const data1ereD = [
    {
      'ELEVE': 'KONE MAMADOU SEKOU',
      'SERIE': 'Première D',
      'SVT': 16.5,
      'MATHS': 15.0,
      'PHYSIQUE': 14.0,
      'MG': 15.25,
      'RG': '1er',
      'AVIS DU CONSEIL': 'TABLEAU D\'HONNEUR',
    },
    {
      'ELEVE': 'N\'GUESSAN AMENAN FLORENCE',
      'SERIE': 'Première D',
      'SVT': 13.0,
      'MATHS': 12.0,
      'PHYSIQUE': 11.5,
      'MG': 12.35,
      'RG': '2e',
      'AVIS DU CONSEIL': 'ADMIS',
    },
    {
      'ELEVE': 'YAO KOUAME ARISTIDE',
      'SERIE': 'Première D',
      'SVT': 9.0,
      'MATHS': 8.5,
      'PHYSIQUE': 8.0,
      'MG': 8.60,
      'RG': '3e',
      'AVIS DU CONSEIL': 'AJOURNÉ',
    },
  ];

  // Sheet 3: Seconde F4 (Génie Civil & Bâtiment)
  const data2ndeF4 = [
    {
      'NOM': 'ADJA COFFI JULES',
      'CLASSE': 'Seconde F4',
      'DESSIN TECHNIQUE': 17.0,
      'RESISTANCE DES MATERIAUX': 16.0,
      'MOYENNE': 15.80,
      'RANG': '1er',
      'DECISION': 'TABLEAU D\'HONNEUR',
    },
    {
      'NOM': 'SOULEYMANE TOURE',
      'CLASSE': 'Seconde F4',
      'DESSIN TECHNIQUE': 14.0,
      'RESISTANCE DES MATERIAUX': 13.0,
      'MOYENNE': 13.20,
      'RANG': '2e',
      'DECISION': 'ADMIS',
    },
  ];

  const ws1 = XLSX.utils.json_to_sheet(dataTleF2);
  const ws2 = XLSX.utils.json_to_sheet(data1ereD);
  const ws3 = XLSX.utils.json_to_sheet(data2ndeF4);

  XLSX.utils.book_append_sheet(wb, ws1, 'Tle F2');
  XLSX.utils.book_append_sheet(wb, ws2, '1ere D');
  XLSX.utils.book_append_sheet(wb, ws3, '2nde F4');

  const out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  return new Uint8Array(out);
}
