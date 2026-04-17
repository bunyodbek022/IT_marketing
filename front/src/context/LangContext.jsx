import { createContext, useState, useContext } from 'react';
import { dict } from '../utils/i18n';

const LangContext = createContext();

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState('uz');

  const t = (key) => dict[lang][key] || key;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => useContext(LangContext);
