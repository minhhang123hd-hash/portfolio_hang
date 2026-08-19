import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";

import Nav from "./components/Nav";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";
import IntroFolder from "./components/IntroFolder";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

const SESSION_KEY = "hangdoan-portfolio-entered";

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [entered, setEntered] = useState(() => sessionStorage.getItem(SESSION_KEY) === "1");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (entered) sessionStorage.setItem(SESSION_KEY, "1");
  }, [entered]);

  const handleEnter = () => {
    setEntered(true);
    setPlaying(true); // start background music the moment the portfolio opens
  };

  if (!entered) {
    return <IntroFolder onEnter={handleEnter} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Nav />
      <main className="flex-1">
        <AnimatedRoutes />
      </main>
      <Footer />
      <MusicPlayer playing={playing} setPlaying={setPlaying} />
    </div>
  );
}
