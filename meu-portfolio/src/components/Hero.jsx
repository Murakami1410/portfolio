import { motion } from 'framer-motion'
import { profile } from '../data/content'

/* ── Blob orgânico mantido exatamente igual ── */
function OrganicBlob() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.5 }}
      className="absolute right-0 md:right-[5%] top-1/2 -translate-y-1/2 w-[200px] h-[200px] md:w-[300px] md:h-[300px] pointer-events-none"
    >
      <motion.div
        className="absolute -inset-[15px] md:-inset-[30px] border border-[#c2b180] rounded-full opacity-20"
        animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <motion.div
        className="absolute inset-0 border border-[#c2b180] opacity-30"
        animate={{ 
          borderRadius: ["60% 40% 30% 70%/60% 30% 70% 40%", "30% 70% 70% 30%/30% 30% 70% 70%", "60% 40% 30% 70%/60% 30% 70% 40%"],
          rotate: [0, 360]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />

      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#c2b180] rounded-full top-1/2 left-1/2 -mt-[2px] -ml-[2px]"
          animate={{
            x: Math.cos((deg * Math.PI) / 180) * (window.innerWidth < 768 ? 90 : 140),
            y: Math.sin((deg * Math.PI) / 180) * (window.innerWidth < 768 ? 90 : 140),
            opacity: [0.15, 0.7, 0.15],
            scale: [0.5, 1.3, 0.5],
          }}
          transition={{ duration: 4 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.35 }}
        />
      ))}

      <motion.div
        className="absolute top-1/2 left-1/2 w-2 h-2 -mt-1 -ml-1 bg-[#c2b180] rounded-full"
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}

export default function Hero() {
  const line1 = 'FELIPE'.split('')
  const line2 = 'MURAKAMI'.split('')

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-between pt-24 pb-10 px-6 md:px-10 relative overflow-hidden">
      
      {/* Labels topo mantidos */}
      <motion.div
        className="flex justify-between w-full"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <span className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.25em] text-[#c2b180] opacity-60">
          [PORTFOLIO · DATA ANALYST]
        </span>
        <span className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.25em] text-[#c2b180] opacity-40">
          [2026]
        </span>
      </motion.div>

      {/* Nome - Alterado tamanho e fonte Inter */}
      <div className="relative leading-[0.85] mt-12 md:mt-6">
        <OrganicBlob />

        {/* FELIPE */}
        <div className="overflow-hidden">
          <div className="flex">
            {line1.map((l, i) => (
              <motion.span key={i}
                className="font-sans font-black text-[clamp(3rem,11vw,8rem)] tracking-tightest block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.55 + i * 0.05, ease: [0.76, 0, 0.24, 1] }}
              >{l}</motion.span>
            ))}
          </div>
        </div>

        {/* MURAKAMI */}
        <div className="overflow-hidden">
          <div className="flex items-baseline">
            {line2.map((l, i) => (
              <motion.span key={i}
                className="font-sans font-black text-[clamp(3rem,11vw,8rem)] tracking-tightest block leading-[0.85]"
                style={{ color: '#c2b180' }}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.75 + i * 0.06, ease: [0.76, 0, 0.24, 1] }}
              >{l}</motion.span>
            ))}
          </div>
        </div>

        {/* ── BOTÕES DE AÇÃO ADICIONADOS ── */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-col md:flex-row items-start md:items-center gap-6 mt-10 md:mt-12"
        >
          <a 
            href="/seu-curriculo.pdf" 
            download
            className="group relative px-8 py-3 border border-[#c2b180]/30 rounded-full overflow-hidden transition-all hover:border-[#c2b180]"
          >
            <span className="relative z-10 font-mono text-[0.6rem] tracking-[0.2em] text-[#c2b180] uppercase group-hover:text-dark transition-colors duration-500">
              Baixar Currículo
            </span>
            <div className="absolute inset-0 bg-[#c2b180] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76,0,0.24,1]" />
          </a>

          <a 
            href="#contact"
            className="group flex items-center gap-3 font-mono text-[0.6rem] tracking-[0.2em] text-[#c2b180]/60 hover:text-[#c2b180] transition-colors"
          >
            <span className="uppercase">Entrar em contato</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </div>

      {/* Meta inferior mantida exatamente igual */}
      <motion.div
        className="flex flex-col md:flex-row justify-between items-start md:items-end py-12 md:py-8 gap-8 md:gap-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <div>
          <p className="font-mono text-[0.6rem] tracking-[0.2em] text-[#c2b180] mb-3 opacity-75">
            ANALISTA DE DADOS · SÃO PAULO, BR
          </p>
          <p className="font-mono text-[0.75rem] max-w-[340px] leading-relaxed opacity-50 tracking-wide">
            {profile.bio}
          </p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-2">
          <span className="font-mono text-[0.6rem] tracking-[0.2em] opacity-35">[MUITO PRAZER]</span>
          <motion.span
            className="font-mono text-[0.6rem] tracking-[0.2em] text-[#c2b180]"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >[SCROLL DOWN ↓]</motion.span>
        </div>
      </motion.div>

      {/* Marquee mantido exatamente igual */}
      <div className="overflow-hidden border-t border-[#c2b180]/15 py-3 md:py-4">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          {[1, 2].map(n => (
            <span key={n} className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.3em] text-[#c2b180] opacity-25 pr-8 shrink-0">
              SQL · PYTHON · POWER BI · TABLEAU · LOOKER · EXCEL · PANDAS · MATPLOTLIB · SEABORN · DAX · POSTGRESQL · MYSQL · GIT · JUPYTER · GOOGLE SHEETS ·
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}