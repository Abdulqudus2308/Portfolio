import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

      {/* Footer */}
      <footer className="footer">
        <p>Designed & Built by <span>Qudus Sakiru</span></p>
        <p className="footer-copy">© {new Date().getFullYear()} All Rights Reserved</p>
      </footer>
    </div>
  )
}
export default App