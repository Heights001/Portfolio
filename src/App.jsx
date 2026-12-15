import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PersonalInfo from "./pages/PersonalInfo";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Journey from "./pages/Journey";
import Background from "./pages/Background";
import Contact from "./pages/Contact";
import ProjectPage from "./pages/ProjectPage";

const HOME_TITLE = "Daniel Okoh Yeboah | Software Engineer, AI & Product Development";
const HOME_DESCRIPTION =
  "Daniel Okoh Yeboah is a software engineer in Accra, Ghana, building web apps and AI features with React, TypeScript, Python and FastAPI.";

// On every navigation: jump to the #section if there is one, otherwise to the top.
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);
  return null;
}

function Home() {
  useEffect(() => {
    document.title = HOME_TITLE;
    document.querySelector('meta[name="description"]')?.setAttribute("content", HOME_DESCRIPTION);
  }, []);
  return (
    <main>
      <PersonalInfo />
      <About />
      <Projects />
      <Journey />
      <Background />
      <Contact />
    </main>
  );
}

function App() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<ProjectPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
