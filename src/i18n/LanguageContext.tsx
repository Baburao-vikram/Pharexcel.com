import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { TRANSLATIONS } from './translations';
import { LANGUAGE_OPTIONS, type LanguageCode, type LanguageOption, type TranslationBundle } from './types';

const STORAGE_KEY = 'pharexcel_language';

function isValidLanguageCode(value: string | null): value is LanguageCode {
  return LANGUAGE_OPTIONS.some((opt) => opt.code === value);
}

function getInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLanguageCode(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted iframe environments.
  }
  return 'en';
}

interface LanguageContextValue {
  language: LanguageCode;
  currentOption: LanguageOption;
  setLanguage: (code: LanguageCode) => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(getInitialLanguage);

  const currentOption = useMemo(
    () => LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0],
    [language],
  );

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage access errors in restricted iframe environments.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = currentOption.htmlLang;
    document.documentElement.dir = currentOption.dir;
  }, [currentOption]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      currentOption,
      setLanguage,
      t: TRANSLATIONS[language],
    }),
    [language, currentOption, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
