import { createContext, useState, useEffect, useContext } from "react";

const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem("app-settings");
    if (savedData) {
      const parsedSettings = JSON.parse(savedData);
      setTheme(parsedSettings.theme ?? "light");
      setLanguage(parsedSettings.language ?? "en");
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      const currentSettings = { theme: theme, language: language };
      localStorage.setItem("app-settings", JSON.stringify(currentSettings));
    }
  }, [theme, language, isLoaded]);

  const resetSettings = () => {
    setTheme("light");
    setLanguage("en");
  };

  return (
    <SettingsContext.Provider
      value={{ theme, setTheme, language, setLanguage, resetSettings }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
