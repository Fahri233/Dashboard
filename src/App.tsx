import React, { useState, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { FilterProvider } from './context/FilterContext';
import { K3DataProvider } from './context/K3DataContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { AdminLoginModal } from './components/common/AdminLoginModal';
import { SystemInfoModal } from './components/common/SystemInfoModal';
import { Info } from 'lucide-react';

// Code Splitting (Lazy Loading) untuk merampingkan ukuran bundle awal
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then(module => ({ default: module.DashboardPage }))
);
const PengolahanPage = lazy(() =>
  import('./pages/PengolahanPage').then(module => ({ default: module.PengolahanPage }))
);
const DatabasePage = lazy(() =>
  import('./pages/DatabasePage').then(module => ({ default: module.DatabasePage }))
);
const KualitasDataPage = lazy(() =>
  import('./pages/KualitasDataPage').then(module => ({ default: module.KualitasDataPage }))
);
const KodifikasiIcdPage = lazy(() =>
  import('./pages/KodifikasiIcdPage').then(module => ({ default: module.KodifikasiIcdPage }))
);

const PageLoadingFallback: React.FC = () => (
  <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 space-y-3">
    <div className="w-8 h-8 border-2 border-[#337357] dark:border-[#6D9F71] border-t-transparent rounded-full animate-spin" />
    <p className="text-xs font-medium text-theme-textMuted">
      Memuat halaman...
    </p>
  </div>
);

const AppFooter: React.FC<{ onOpenInfo: () => void }> = ({ onOpenInfo }) => {
  const { lang } = useLanguage();
  return (
    <footer className="mt-8 pt-4 border-t border-theme-borderSubtle flex flex-wrap items-center justify-between gap-2 text-xs text-theme-textSubtle no-print">
      <span className="font-medium text-theme-textMuted">
        SIGAP K3 — Puskesmas Tegalrejo
      </span>
      <button
        type="button"
        onClick={onOpenInfo}
        className="inline-flex items-center gap-1.5 text-theme-textMuted hover:text-[#337357] dark:hover:text-[#EA9AB2] font-medium transition-colors cursor-pointer"
      >
        <Info className="w-3.5 h-3.5" />
        <span>{lang === 'id' ? 'Alur Kerja & Glosarium (ID–EN)' : 'Workflow & Glossary (ID–EN)'}</span>
      </button>
    </footer>
  );
};

export const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSystemInfoOpen, setIsSystemInfoOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <AuthProvider>
            <FilterProvider>
              <K3DataProvider>
                <BrowserRouter>
                <div className="min-h-screen flex flex-col bg-theme-base text-theme-text transition-colors">
                  {/* Header Banner */}
                  <Header onToggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
                  <AdminLoginModal />

                {/* Main Content Area with Sidebar - full desktop width */}
                <div className="flex-1 flex w-full">
                  {/* Sidebar Navigation */}
                  <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

                  {/* Page Content */}
                  <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 flex flex-col justify-between transition-all">
                    <div>
                      <Suspense fallback={<PageLoadingFallback />}>
                        <Routes>
                          <Route path="/" element={<DashboardPage />} />
                          <Route path="/pengolahan" element={<PengolahanPage />} />
                          <Route path="/database" element={<DatabasePage />} />
                          <Route path="/kualitas-data" element={<KualitasDataPage />} />
                          <Route path="/kodifikasi" element={<KodifikasiIcdPage />} />
                          <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                      </Suspense>
                    </div>

                    <AppFooter onOpenInfo={() => setIsSystemInfoOpen(true)} />
                    <SystemInfoModal
                      isOpen={isSystemInfoOpen}
                      onClose={() => setIsSystemInfoOpen(false)}
                    />
                  </main>
                </div>
              </div>
              </BrowserRouter>
            </K3DataProvider>
          </FilterProvider>
        </AuthProvider>
      </ToastProvider>
    </LanguageProvider>
  </ThemeProvider>
  );
};

export default App;
