import React from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Experiments from './components/Experiments';
import Credentials from './components/Credentials';
import Journey from './components/Journey';
import Contact from './components/Contact';
import { ThemeProvider } from './context/ThemeContext';
import { PROFILE } from './constants';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen overflow-x-clip bg-navy-bg text-navy-fg font-sans selection:bg-navy-cyan/25 selection:text-navy-fg transition-colors duration-250">
        {/* Framed Bento Dashboard Layout */}
        <div className="max-w-[1280px] mx-auto lg:px-6 lg:py-6 flex flex-col lg:flex-row gap-4 lg:gap-6">
          <Sidebar />

          <div className="flex-1 min-w-0 px-3.5 sm:px-6 lg:px-0 pb-6 lg:pb-0">
            <main>
              <Hero />
              <About />
              <Experiments />
              <Credentials />
              <Journey />
              <Contact />
            </main>

            <footer className="mt-4 sm:mt-6 bento-card rounded-2xl px-5 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left font-mono text-[10px] sm:text-[11px] text-navy-comment">
              <p>
                &copy; {new Date().getFullYear()} {PROFILE.fullName.toUpperCase()} // {PROFILE.brand}
              </p>
              <p>
                PMA CLASS OF 2027 · PAVIA, ILOILO · BUILT WITH ANTIGRAVITY
              </p>
            </footer>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
