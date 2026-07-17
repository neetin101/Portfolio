import { Route, Routes } from 'react-router';
import Home from '../pages/Home';
// import About from '../pages/About';
// import Projects from '../pages/Projects';
import NotFound from '../pages/NotFound';
import Contact from '../pages/Contact';
// import Blogs from '../pages/Blogs';
// import Skills from '../pages/Skills';
// import Experience from '../pages/Experience';
import Header from '../components/Header';

export default function AppRouting() {
  return (
    <>
      <Header />

      <Routes>
        <Route index element={<Home />} />
        {/* <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="skills" element={<Skills />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="experience" element={<Experience />} /> */}
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
