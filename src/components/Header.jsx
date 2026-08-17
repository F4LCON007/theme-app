import { useSettings } from "../context/SettingsContext";

export default function Header() {
  const { language } = useSettings();
  const isEn = language === "en";

  // Translations based on the image provided
  const superTitle = isEn ? "Screen settings" : "การตั้งค่าหน้าจอ";
  const title = isEn ? "Welcome" : "ยินดีต้อนรับ";
  const subTitle = isEn
    ? "Select the theme and language you want"
    : "เลือกธีมและภาษาที่คุณต้องการ";

  return (
    <div className="mb-8">
      <p className="text-blue-700 font-semibold text-sm mb-2">{superTitle}</p>
      <h1 className="text-4xl font-bold mb-3">{title}</h1>
      <p className="text-gray-500 text-sm">{subTitle}</p>
    </div>
  );
}
