
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { ComparisonTable } from './components/ComparisonTable';
import { CloudSection } from './components/CloudSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { Editor } from './components/Editor/Editor';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'editor'>('landing');

  const openEditor = () => setView('editor');
  const closeEditor = () => setView('landing');

  if (view === 'editor') {
    return <Editor onExit={closeEditor} />;
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black scroll-smooth">
      <Header onOpenEditor={openEditor} />
      <main>
        <Hero onOpenEditor={openEditor} />
        <Features />
        <ComparisonTable />
        <CloudSection />
        <FinalCTA onOpenEditor={openEditor} />
      </main>
      <Footer />
    </div>
  );
};

export default App;
