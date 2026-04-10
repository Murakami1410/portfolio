import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { projects } from '../data/content'
import GoldDivider from './GoldDivider'

function ProjectCard({ project, index }) {
  const isEven = index % 2 === 0
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      // Aumentei um pouco a largura no desktop para o texto espalhar melhor
      className={`relative w-full md:w-[45%] lg:w-[42%] mb-16 md:mb-24 flex flex-col ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}
    >
      {/* BOX: No mobile ela agora é mais alta (aspect-[3/4]) para o texto preencher verticalmente */}
      <div className="bg-[#c2b180]/10 border border-[#c2b180]/20 rounded-sm p-8 md:p-10 lg:p-12 aspect-[3/4] sm:aspect-square md:aspect-video flex flex-col justify-center relative overflow-hidden group hover:border-[#c2b180]/50 transition-colors duration-500">
        
        {/* ID de fundo - Agora maior para preencher o vazio */}
        <span className="font-sans font-black text-[clamp(6rem,20vw,10rem)] text-[#c2b180] opacity-5 absolute -top-4 -left-4 pointer-events-none select-none">
          {project.id}
        </span>

        {/* Conteúdo de Texto */}
        <div className="relative z-10 flex flex-col h-full justify-center">
          <p className="font-mono text-[clamp(0.7rem,2vw,0.8rem)] tracking-[0.4em] text-[#c2b180] font-bold mb-4 uppercase">
            {project.category}
          </p>
          
          {/* Título: Bem maior e mais "bold" */}
          <h3 className="font-sans font-black text-[clamp(1.8rem,5vw,2.5rem)] mb-4 text-[#2c2c2c] dark:text-[#FAF9F6] leading-[1.1] transition-colors duration-500">
            {project.title}
          </h3>
          
          {/* Descrição: Aumentei o tamanho base (0.95rem) para encher a caixa */}
          <p className="font-sans text-[clamp(0.95rem,2.5vw,1.1rem)] leading-snug opacity-80 text-[#2c2c2c] dark:text-[#FAF9F6] mb-8 transition-colors duration-500 max-w-full">
            {project.description}
          </p>

          <div className="mt-4">
            <a 
              href={project.link} 
              className="inline-block font-mono text-[clamp(0.8rem,2vw,0.9rem)] tracking-[0.2em] text-[#c2b180] font-bold border-b-2 border-[#c2b180]/60 pb-1 hover:border-[#c2b180] transition-all"
            >
              DETALHES ↗
            </a>
          </div>
        </div>

        {/* Onda decorativa */}
        <svg width="100%" height="50" viewBox="0 0 400 60" className="opacity-10 absolute bottom-0 left-0 pointer-events-none">
           <path d="M0,30 Q50,10 100,30 T200,30 T300,30 T400,30" fill="none" stroke="#c2b180" strokeWidth="1.5" />
        </svg>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] })
  
  // Fade out do texto
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])

  return (
    <>
      <section ref={sectionRef} id="work" className="relative w-full bg-[#e3e1db] dark:bg-[#2c2c2c] pb-24 transition-colors duration-500">
        
        {/* ── BLOCO STICKY ── */}
        <div className="sticky top-0 h-screen w-full pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1400px] flex flex-row items-center justify-center px-4">
            
            {/* FEATURED: Usando CLAMP para responsividade fluida */}
            <motion.div style={{ opacity: textOpacity }} className="flex-1 flex justify-end pr-2 md:pr-10">
              <span className="font-sans font-black text-[clamp(1.2rem,7vw,5.5rem)] tracking-tightest leading-none text-[#2c2c2c] dark:text-[#e3e1db] transition-colors duration-500 text-right">
                FEATURED
              </span>
            </motion.div>

            {/* KANJI DESKTOP */}
            <div className="hidden md:flex flex-col items-center gap-[4px] shrink-0">
              <span className="font-mono text-[0.8rem] text-[#c2b180] tracking-[0.2em] opacity-50">「</span>
              {['そ', 'し', 'て'].map((c, i) => (
                <span key={i} className="font-serif text-[clamp(2rem,6vw,4.5rem)] text-[#c2b180] leading-[1.1] drop-shadow-md">{c}</span>
              ))}
              <span className="font-mono text-[0.8rem] text-[#c2b180] tracking-[0.2em] opacity-50">」</span>
            </div>

            {/* KANJI MOBILE */}
            <motion.div style={{ opacity: textOpacity }} className="flex md:hidden flex-col items-center gap-[2px] shrink-0">
              {['そ', 'し', 'て'].map((c, i) => (
                <span key={i} className="font-serif text-[1.8rem] text-[#c2b180] leading-[1.1]">{c}</span>
              ))}
            </motion.div>

            {/* PROJECTS: Usando CLAMP para responsividade fluida */}
            <motion.div style={{ opacity: textOpacity }} className="flex-1 flex justify-start pl-2 md:pl-10">
              <span className="font-sans font-black text-[clamp(1.2rem,7vw,5.5rem)] tracking-tightest leading-none text-[#2c2c2c] dark:text-[#e3e1db] transition-colors duration-500 text-left">
                PROJECTS
              </span>
            </motion.div>

          </div>
        </div>

       

        <div className="h-[95vh]" />

        {/* GRID DE PROJETOS */}
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
          <div className="flex flex-col">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>

       
      </section>

      <GoldDivider symbol="◈" />
    </>
  )
}