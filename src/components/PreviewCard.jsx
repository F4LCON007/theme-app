import { useSettings } from "../context/SettingsContext";

export default function PreviewCard() {
  const { theme, language } = useSettings();
  const isEn = language === "en";

  // Translations
  const title = isEn ? "Settings Preview" : "ตัวอย่างการตั้งค่า";
  const themeLabel = isEn ? "Current Theme" : "ธีมปัจจุบัน";
  const themeValue =
    theme === "light" ? (isEn ? "Light" : "สว่าง") : isEn ? "Dark" : "มืด";
  const langLabel = isEn ? "Current Language" : "ภาษาปัจจุบัน";
  const langValue =
    language === "en" ? (isEn ? "English" : "อังกฤษ") : isEn ? "Thai" : "ไทย";
  const message = isEn
    ? "This is your preference preview."
    : "นี่คือหน้าตัวอย่างการตั้งค่า";

  // Theming colors
  const cardBg =
    theme === "dark"
      ? "bg-gray-800 text-white border-gray-700"
      : "bg-white text-black border-gray-200";
  const borderClass = theme === "dark" ? "border-gray-600" : "border-gray-200";
  const msgBg = theme === "dark" ? "bg-gray-700" : "bg-slate-100";

  return (
    <div className={`p-8 rounded-3xl shadow-sm border flex flex-col ${cardBg}`}>
      <h2 className="text-xl font-bold mb-6">{title}</h2>

      <div className={`flex justify-between py-3 border-b ${borderClass}`}>
        <span className="text-sm font-medium">{themeLabel}</span>
        <span className="font-bold text-sm">{themeValue}</span>
      </div>

      <div className={`flex justify-between py-3 border-b mb-8 ${borderClass}`}>
        <span className="text-sm font-medium">{langLabel}</span>
        <span className="font-bold text-sm">{langValue}</span>
      </div>

      <div className={`p-4 rounded-xl mt-auto ${msgBg}`}>
        <p className="text-sm font-medium">{message}</p>
      </div>
    </div>
  );
}
