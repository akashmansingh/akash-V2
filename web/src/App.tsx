import MeshBackground from './components/MeshBackground'
import ProgressBar from './components/ProgressBar'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import { Experience, Work } from './components/ExperienceWork'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <ProgressBar />
      <MeshBackground />
      <Nav />
      <Hero />
      <main>
        <About />
        <Education />
        <Skills />
        <Experience />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
