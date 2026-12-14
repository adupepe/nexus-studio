import { createContext, useContext, ReactNode } from 'react';
import { config } from '../data/config';

type Lang = 'en' | 'pl';

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ 
  children, 
  value 
}: { 
  children: ReactNode; 
  value: { lang: Lang; setLang: (l: Lang) => void } 
}) {
  const t = (key: string): string => {
    const dict = config.translations[value.lang];
    return (dict as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ ...value, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
