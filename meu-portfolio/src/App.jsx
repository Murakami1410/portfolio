
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import About        from './components/About'
import ScrollBridge from './components/ScrollBridge'
import Projects     from './components/Projects'
import Skills       from './components/Skills'
import Contact      from './components/Contact'
import GoldDivider  from './components/GoldDivider'

export default function App() {


  return (
    // ── DIV GLOBAL COM CORES E TRANSIÇÃO ──
    <div className="bg-[#e3e1db] dark:bg-[#2c2c2c] text-[#2c2c2c] dark:text-[#e3e1db] min-h-screen transition-colors duration-500">
      

      {/* Navegação */}
      <Navbar />

      {/* Conteúdo */}
      <main>
        <Hero />
        <About />
        <ScrollBridge />
        <Projects />
        <Skills />
        <Contact />
      </main>
      
    </div>
  )
}