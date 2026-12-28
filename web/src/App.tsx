import { useSmoothScroll } from './hooks/useSmoothScroll'
import ProgressBar from './components/ProgressBar'
import ThreeBackground from './components/ThreeBackground'
import Nav from './components/Nav'
import Hero from './components/Hero'
import ExpandingFrame from './components/ExpandingFrame'
import ExperienceSection from './components/ExperienceSection'
import MaskedVideo from './components/MaskedVideo'
import LogoSwipe from './components/LogoSwipe'
import EducationSection from './components/EducationSection'
import CircleReveal from './components/CircleReveal'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <ProgressBar />
      <ThreeBackground />
      <Nav />
      <Hero />
      <main>
        <ExpandingFrame />
        <ExperienceSection />
        <MaskedVideo />
        <LogoSwipe />
        <EducationSection />
        <CircleReveal />
      </main>
    </>
  )
}
