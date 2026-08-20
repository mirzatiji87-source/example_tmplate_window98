import { TRANSLATIONS, TranslationData } from './translations';
import { Language } from '../types/portfolio';

export { TRANSLATIONS };
export type { TranslationData };

// Default English fallback exports for existing imports
export const DEFAULT_LANG: Language = 'id'; // Or 'en'
export const PERSONAL_INFO = TRANSLATIONS.en.personal;
export const PROJECTS_DATA = TRANSLATIONS.en.projects;
export const SKILLS_DATA = TRANSLATIONS.en.skillCategories;
export const CAREER_DATA = TRANSLATIONS.en.career;
export const EDUCATION_DATA = TRANSLATIONS.en.education;
export const CERTIFICATIONS_DATA = TRANSLATIONS.en.certifications;
export const DESKTOP_SHORTCUTS = TRANSLATIONS.en.desktopShortcuts;
export const CLIPPY_KNOWLEDGE = TRANSLATIONS.en.clippyKnowledge;
