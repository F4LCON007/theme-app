import { useSettings } from "../context/SettingsContext";

export default function SettingsPanel() {
  const { theme, setTheme, language, setLanguage, resetSettings } =
    useSettings();
  const isEn = language === "en";

  // Dynamic styles for active vs inactive buttons
  const activeBtn = "bg-blue-600 text-white shadow-sm border border-blue-600";
  const inactiveBtn =
    "bg-transparent text-gray-700 border border-gray-300 hover:bg-gray-100";
  const darkInactiveBtn =
    "bg-transparent text-gray-300 border border-gray-600 hover:bg-gray-700";

  const cardBg =
    theme === "dark"
      ? "bg-gray-800 text-white border-gray-700"
      : "bg-white text-black border-gray-200";
  const currentInactive = theme === "dark" ? darkInactiveBtn : inactiveBtn;

  return (
    <div className={`p-8 rounded-3xl shadow-sm border flex flex-col ${cardBg}`}>
      <h2 className="text-xl font-bold mb-6">
        {isEn ? "Settings" : "การตั้งค่า"}
      </h2>

      {/* Theme Selection */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-3">
          {isEn ? "Theme" : "ธีม"}
        </label>
        <div className="flex gap-3">
          <button
            onClick={() => setTheme("light")}
            className={`flex-1 py-2.5 rounded-lg font-medium transition-colors ${theme === "light" ? activeBtn : currentInactive}`}
          >
            {isEn ? "Light" : "สว่าง"}
          </button>
          <button
            onClick={() => setTheme("dark")}
            className={`flex-1 py-2.5 rounded-lg font-medium transition-colors ${theme === "dark" ? activeBtn : currentInactive}`}
          >
            {isEn ? "Dark" : "มืด"}
          </button>
        </div>
      </div>

      {/* Language Selection */}
      <div className="mb-8">
        <label className="block text-sm font-semibold mb-3">
          {isEn ? "Language" : "ภาษา"}
        </label>
        <div className="flex gap-3">
          <button
            onClick={() => setLanguage("en")}
            className={`flex-1 py-2.5 rounded-lg font-medium transition-colors ${language === "en" ? activeBtn : currentInactive}`}
          >
            {isEn ? "EN - English" : "EN - อังกฤษ"}
          </button>
          <button
            onClick={() => setLanguage("th")}
            className={`flex-1 py-2.5 rounded-lg font-medium transition-colors ${language === "th" ? activeBtn : currentInactive}`}
          >
            {isEn ? "TH - Thai" : "TH - ไทย"}
          </button>
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={resetSettings}
        className={`w-full py-2.5 rounded-lg font-medium transition-colors mt-auto ${theme === "dark" ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
      >
        {isEn ? "Reset Settings" : "รีเซ็ตการตั้งค่า"}
      </button>
    </div>
  );
}
