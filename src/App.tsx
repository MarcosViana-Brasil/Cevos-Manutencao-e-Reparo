import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PageId } from './data/siteData';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { QuickQuotePage } from './pages/QuickQuotePage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(
    undefined
  );

  const handleNavigate = (page: PageId, serviceId?: string) => {
    setPreselectedServiceId(serviceId);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A192F] text-slate-100">
      <Header currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'sobre' && <AboutPage onNavigate={(p) => handleNavigate(p)} />}
        {currentPage === 'servicos' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'orcamento' && (
          <QuickQuotePage preselectedServiceId={preselectedServiceId} />
        )}
        {currentPage === 'contato' && <ContactPage />}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}
