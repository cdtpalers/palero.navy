import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Experiments from './components/Experiments';
import Contact from './components/Contact';
import { ThemeProvider } from './context/ThemeContext';
import { PROFILE } from './constants';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-navy-bg text-navy-fg font-sans selection:bg-navy-gold/30 selection:text-navy-fg transition-colors duration-300">
        <Navbar />

        <main className="max-w-5xl mx-auto px-5 sm:px-6">
          <Hero />
          <About />
          <Journey />
          <Experiments />
          <Contact />
        </main>

        <footer className="mt-10 border-t border-navy-comment/15 glass">
          <div className="max-w-5xl mx-auto px-5 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-navy-comment">
            <p>
              &copy; {new Date().getFullYear()} {PROFILE.fullName.toUpperCase()} // {PROFILE.brand}
            </p>
            <p className="text-[11px]">
              PMA CLASS OF 2027 · BUILT WITH ANTIGRAVITY
            </p>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
};

export default App;
