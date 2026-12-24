
import './App.css';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/sections/Hero/Hero.jsx';
import About from './components/sections/About/About.jsx';
import Skills from './components/sections/Skills/Skills.jsx';
import Interests from './components/sections/Interests/Interests.jsx';
import Contact from './components/sections/Contact/Contact.jsx';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Interests />
        <Contact />
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2026 Suzana AlEssmail. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
