import { useCursor } from './hooks/useCursor'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import About        from './components/About'
import ScrollBridge from './components/ScrollBridge'
import Projects     from './components/Projects'
import Skills       from './components/Skills'
import Contact      from './components/Contact'
import GoldDivider  from './components/GoldDivider'

export default function App() {
  const { dotRef, ringRef } = useCursor()

  return (
    <>
      {/* Cursor */}
      <div className="cur-dot"  ref={dotRef}  />
      <div className="cur-ring" ref={ringRef} />

      {/* Navegação */}
      <Navbar />

      {/* Conteúdo */}
      <main>
        <Hero />
        <About />
        <ScrollBridge />
        <Projects />
        <GoldDivider symbol="◇" />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
