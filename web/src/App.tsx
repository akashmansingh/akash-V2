import { Suspense, lazy } from 'react'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import ProgressBar from './components/ProgressBar'
import Nav from './components/Nav'

const ThreeBackground = lazy(() => import('./components/ThreeBackground'))
import Hero from './components/Hero'
import ExpandingFrame from './components/ExpandingFrame'
import ExperienceSection from './components/ExperienceSection'
import WorkSection from './components/WorkSection'
import LogoSwipe from './components/LogoSwipe'
import EducationSection from './components/EducationSection'
import CircleReveal from './components/CircleReveal'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <ProgressBar />
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>
      <Nav />
      <Hero />
      <main>
        <ExpandingFrame />
        <ExperienceSection />
        <WorkSection />
        <LogoSwipe />
        <EducationSection />
        <CircleReveal />
      </main>
    </>
  )
}
