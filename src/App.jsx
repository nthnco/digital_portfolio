import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Interests from './components/Interests';
import Contact from './components/Contact';
import Resume from './components/Resume';
import './styles/global.css';

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Interests />
        <Contact />
        <Resume />
      </main>
    </>
  );
}

export default App;
