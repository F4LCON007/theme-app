import { SettingsProvider, useSettings } from "./context/SettingsContext";
import Header from "./components/Header";
import SettingsPanel from "./components/SettingsPanel";
import PreviewCard from "./components/PreviewCard";

function AppContent() {
  const { theme } = useSettings();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 p-8 md:p-16 ${theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}`}
    >
      <div className="max-w-5xl mx-auto">
        <Header />
        {/* Uses grid to place panels side-by-side on larger screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <SettingsPanel />
          <PreviewCard />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
}
