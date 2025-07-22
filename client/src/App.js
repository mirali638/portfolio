import './App.css';
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Skills from "./components/Skills";
// import Contact from "./components/Contact";
import ProjectDetails from "./components/ProjectDetails"; 
import {Routes, Route} from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutme" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:projectName" element={<ProjectDetails />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/skills" element={<Skills />} />
      </Routes>
      <Footer />
    </>
  );
}
export default App;