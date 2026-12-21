import { createContext, useContext, useLayoutEffect, useState } from "react";
import { setPageLanguage } from "./translate";

const LangContext = createContext({ lang: "en", setLang: () => {} });
const CODES = ["en", "hi", "or"];

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("agrostart-lang");
    return CODES.includes(saved) ? saved : "en";
  });
  useLayoutEffect(() => {
    localStorage.setItem("agrostart-lang", lang);
    setPageLanguage(lang);
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
