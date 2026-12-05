import { useState } from 'react';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { MobileMenu } from './components/MobileMenu';
import { Navbar } from './components/Navbar';
import { About } from './components/sections/About';
import { Achievements } from './components/sections/Achievements';
import { Contact } from './components/sections/Contact';
import { Home } from './components/sections/Home';
import { Projects } from './components/sections/Projects';
import { NAV_LINKS } from './data/navigation';
import { useActiveSection } from './hooks/useActiveSection';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
      <div
        className={`min-h-screen transition-opacity duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } bg-gruvbox-bg bg-gruvbox-grid text-gruvbox-fg flex flex-col`}
      >
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} activeSection={activeSection} />
        <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <main className="flex-1">
          <Home />
          <About />
          <Projects />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
