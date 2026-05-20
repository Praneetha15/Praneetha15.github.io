import React from 'react';
import { Navigation }  from './components/layout/Navigation';
import { Footer }      from './components/layout/Footer';
import { Hero }        from './components/sections/Hero';
import { About }       from './components/sections/About';
import { Skills }      from './components/sections/Skills';
import { Experience }  from './components/sections/Experience';
import { Projects }    from './components/sections/Projects';
import { Education }   from './components/sections/Education';
import { Contact }     from './components/sections/Contact';

/**
 * Root application component — assembles the single-page portfolio layout.
 * All navigation, sections, and footer are rendered in a single scrollable document.
 */
const App: React.FC = () => (
  <>
    <Navigation />
    <main>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
