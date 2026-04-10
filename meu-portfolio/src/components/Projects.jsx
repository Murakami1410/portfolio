import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { projects } from '../data/content'
import GoldDivider from './GoldDivider'

/* ── Card de Projeto ── */
function ProjectCard({ project, index }) {
  const isEven = index % 2 === 0
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className={`relative w-full md:w-[42%] mb-12 md:mb-24 flex flex-col ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}
    >
      <div className="bg-[#c2b180]/10 border border-[#c2b180]/20 rounded-sm p-4 md:p-8 aspect-video flex items-center justify-center relative overflow-hidden">
        <span className="font-bebas text-8xl text-[#c2b180] opacity-20 absolute bottom-4 right-4">{project.id}</span>
        <svg width="80%" height="60" viewBox="0 0 400 60" className="opacity-40">
           <path d="M0,30 Q50,10 100,30 T200,30 T300,30 T400,30" fill="none" stroke="#c2b180" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="mt-6">
        <p className="font-mono text-[0.55rem] tracking-[0.2em] text-[#c2b180] font-bold mb-2 uppercase">{project.category}</p>
        <h3 className="font-serif text-xl md:text-3xl mb-4 text-[#2c2c2c] dark:text-[#e3e1db] transition-colors duration-500">{project.title}</h3>
        <p className="font-mono text-xs leading-relaxed opacity-70 text-[#2c2c2c] dark:text-[#e3e1db] mb-6 transition-colors duration-500">{project.description}</p>
        <a href={project.link} className="font-mono text-[0.6rem] tracking-[0.2em] text-[#c2b180] font-bold border-b border-[#c2b180]/40 pb-1 hover:text-[#2c2c2c] dark:hover:text-[#e3e1db] transition-all">DETALHES ↗</a>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  })
  
  // O texto some MUITO RÁPIDO: vai de 1 (visível) para 0 (invisível) nos primeiros 10% da seção
  const textOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])

  return (
    <>
      <GoldDivider symbol="✦" />

      {/* ── SECTION PRINCIPAL ── */}
      <section ref={sectionRef} id="work" className="relative w-full bg-[#e3e1db] dark:bg-[#2c2c2c] pb-24 transition-colors duration-500">
        
        {/* ── BLOCO STICKY ── */}
        <div className="sticky top-0 h-screen w-full pointer-events-none z-0 overflow-hidden">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] flex flex-row items-center justify-center px-4">
            
            {/* FEATURED */}
            <motion.div style={{ opacity: textOpacity }} className="flex-1 flex justify-end pr-4 md:pr-10">
              <span className="font-bebas text-4xl md:text-[5.5rem] tracking-[0.2em] md:tracking-[0.3em] text-[#2c2c2c] dark:text-[#e3e1db] transition-colors duration-500">
                FEATURED
              </span>
            </motion.div>

            {/* KANJI DESKTOP - Não tem fade (Fica na tela no PC) */}
            <div className="hidden md:flex flex-col items-center gap-[4px] shrink-0">
              <span className="font-mono text-[0.8rem] text-[#c2b180] tracking-[0.2em] opacity-50">「</span>
              {['仕', '事'].map((c, i) => (
                <span key={i} className="font-serif text-[4.5rem] text-[#c2b180] leading-[1.1] drop-shadow-md">{c}</span>
              ))}
              <span className="font-mono text-[0.8rem] text-[#c2b180] tracking-[0.2em] opacity-50">」</span>
            </div>

            {/* KANJI MOBILE - TEM FADE (Some junto com os textos no celular) */}
            <motion.div style={{ opacity: textOpacity }} className="flex md:hidden flex-col items-center gap-[4px] shrink-0">
              <span className="font-mono text-[0.8rem] text-[#c2b180] tracking-[0.2em] opacity-50">「</span>
              {['仕', '事'].map((c, i) => (
                <span key={i} className="font-serif text-3xl text-[#c2b180] leading-[1.1] drop-shadow-md">{c}</span>
              ))}
              <span className="font-mono text-[0.8rem] text-[#c2b180] tracking-[0.2em] opacity-50">」</span>
            </motion.div>

            {/* PROJECTS */}
            <motion.div style={{ opacity: textOpacity }} className="flex-1 flex justify-start pl-4 md:pl-10">
              <span className="font-bebas text-4xl md:text-[5.5rem] tracking-[0.2em] md:tracking-[0.3em] text-[#2c2c2c] dark:text-[#e3e1db] transition-colors duration-500">
                PROJECTS
              </span>
            </motion.div>

          </div>
        </div>

        {/* Labels fixos no topo */}
        <div className="absolute top-0 left-0 w-full flex justify-between px-6 md:px-10 pt-16 md:pt-20 z-10 pointer-events-none">
          <span className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.25em] text-[#2c2c2c] dark:text-[#e3e1db] opacity-60 transition-colors duration-500">[ SELEÇÃO ]</span>
          <span className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.25em] text-[#2c2c2c] dark:text-[#e3e1db] opacity-60 transition-colors duration-500">2026</span>
        </div>

        {/* ESPAÇADOR REDUZIDO */}
        <div className="h-[95vh]" />

        {/* ── GRID DE PROJETOS ── */}
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
          <div className="flex flex-col">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>

        {/* CTA GitHub */}
        <div className="text-center mt-20 relative z-20">
          <a href="https://github.com/felipemurakami" target="_blank" rel="noreferrer" 
             className="font-mono text-[0.6rem] tracking-[0.25em] text-[#c2b180] font-bold border-b border-[#c2b180]/40 pb-1 hover:text-[#2c2c2c] dark:hover:text-[#e3e1db] transition-all">
            REPOSITÓRIO COMPLETO ↗
          </a>
        </div>
      </section>

      <GoldDivider symbol="◈" />
    </>
  )
}