import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { RenderService } from './pages/RenderService';
import { Quote } from './pages/Quote';
import { Studio } from './pages/Studio';
import { Contact } from './pages/Contact';
import { Page, Category } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('HOME');
  const [categoryFilter, setCategoryFilter] = useState<Category>('ALL');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'HOME':
        return <Home setPage={setCurrentPage} />;
      case 'PROJECTS':
        return <Projects activeCategory={categoryFilter} setCategory={setCategoryFilter} />;
      case 'RENDER_SERVICE':
        return <RenderService />;
      case 'QUOTE':
        return <Quote />;
      case 'STUDIO':
        return <Studio />;
      case 'CONTACT':
        return <Contact />;
      default:
        return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-900 bg-stone-50">
      <Header 
        currentPage={currentPage} 
        setPage={setCurrentPage} 
        setCategoryFilter={setCategoryFilter}
      />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}

export default App;