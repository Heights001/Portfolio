import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PersonalInfo from "./pages/PersonalInfo";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Journey from "./pages/Journey";
import Background from "./pages/Background";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <PersonalInfo />
        <About />
        <Projects />
        <Journey />
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
