import type { LanguageCode, TranslationBundle } from '../types';
import { ar } from './ar';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { hi } from './hi';
import { ja } from './ja';
import { ko } from './ko';
import { ru } from './ru';
import { zh } from './zh';

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en,
  es,
  fr,
  de,
  ko,
  ja,
  ru,
  zh,
  ar,
  hi,
};
