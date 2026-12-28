import { useSmoothScroll } from './hooks/useSmoothScroll'
import ProgressBar from './components/ProgressBar'
import ThreeBackground from './components/ThreeBackground'
import Nav from './components/Nav'
import Hero from './components/Hero'
import ExpandingFrame from './components/ExpandingFrame'
import LogoSwipe from './components/LogoSwipe'
import OversizedType from './components/OversizedType'
import MaskedVideo from './components/MaskedVideo'
import SlidingWordmark from './components/SlidingWordmark'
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
        <LogoSwipe />
        <OversizedType />
        <MaskedVideo />
        <SlidingWordmark />
        <CircleReveal />
      </main>
    </>
  )
}
