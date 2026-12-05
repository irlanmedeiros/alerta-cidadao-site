import Nav from './components/Nav'
import Hero from './components/Hero'
import RouterSection from './components/RouterSection'
import HowItWorks from './components/HowItWorks'
import Apps from './components/Apps'
import Situations from './components/Situations'
import Trust from './components/Trust'
import AI from './components/AI'
import Protection from './components/Protection'
import Privacy from './components/Privacy'
import Faq from './components/Faq'
import Cta from './components/Cta'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()
  return (
    <>
      <a className="sr-only" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <RouterSection />
        <HowItWorks />
        <Apps />
        <Situations />
        <Trust />
        <AI />
        <Protection />
        <Privacy />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
