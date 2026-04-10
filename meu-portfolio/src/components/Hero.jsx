import { motion } from 'framer-motion'
import { profile } from '../data/content'

/* ── FUNDO DE COLUNAS VERTICAIS (AGORA COM 30 COLUNAS) ── */
function VerticalForestBackground() {
  const greens = ['#050f0b', '#0a1a14', '#0f261d', '#07150f', '#122b21']
  
  return (
    <div className="absolute inset-0 z-0 flex w-full h-full overflow-hidden pointer-events-none">
      {/* Aumentado de Array(15) para Array(30) para maior densidade */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="h-full flex-1"
          style={{ backgroundColor: greens[i % greens.length] }}
          animate={{
            backgroundColor: [
              greens[i % greens.length],
              greens[(i + 1) % greens.length],
              greens[i % greens.length]
            ],
          }}
          transition={{
            duration: 8 + (i % 3), // Variação leve na duração para organicidade
            repeat: Infinity,
            ease: "linear",
            delay: i * 0.2 // Delay menor para acompanhar a densidade
          }}
        >
          {/* Linha sutil para separar as colunas */}
          <div className="w-full h-full border-r border-white/[0.02]" />
        </motion.div>
      ))}
      {/* Overlay de textura de grão */}
      <div 
        className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  )
}

export default function Hero() {
  // Estilo compartilhado para o stretch vertical das letras (AUMENTADO)
  const tallLetterStyle = {
    display: 'block',
    transform: 'scaleY(.8)', // Aumentado de 2.2 para 2.8 para maior impacto editorial
    transformOrigin: 'center',
  }

  return (
    <section 
      id="hero" 
      // h-screen e items-center garantem a centralização vertical perfeita de todo o conteúdo
      className="h-screen flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden bg-[#050f0b]"
    >
      <VerticalForestBackground />

      {/* Labels superiores (Absolutos para não interferir na centralização) */}
      <motion.div
        className="absolute top-12 left-6 right-6 md:left-12 md:right-12 flex justify-between z-10 font-mono text-[0.65rem] md:text-[0.7rem] tracking-[0.4em] text-[#c2b180] uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        
       
      </motion.div>

      {/* ── CONTEÚDO CENTRALIZADO (F . . . M ⦿ M . . . F) ── */}
      <div className="flex flex-col items-center justify-center z-10 w-full overflow-visible mt-20 md:mt-0">
        
        <div className="flex items-center w-full max-w-[1900px] gap-2">
          
          {/* LADO ESQUERDO: F (na borda) M (no meio) */}
          <div className="flex-1 flex items-center justify-between overflow-visible">
            <motion.span
              style={tallLetterStyle}
              initial={{ x: -150, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
              className="font-sans font-black text-[18vw] md:text-[16rem] leading-none text-[#D6D3C1] tracking-tighter"
            >F</motion.span>
            
            <motion.span
              style={tallLetterStyle}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.7 }}
              className="font-sans font-black text-[18vw] md:text-[16rem] leading-none text-[#D6D3C1] tracking-tighter opacity-25"
            >M</motion.span>
          </div>

          {/* Símbolo central minimalista (O "⦿") */}
          <div className="px-6 md:px-20 shrinking-0">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 md:w-28 md:h-28 border-2 border-[#c2b180] border-t-transparent rounded-full flex items-center justify-center"
            >
              <motion.div 
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3 h-3 md:w-4 md:h-4 bg-[#c2b180] rounded-full shadow-[0_0_15px_#c2b180]" 
              />
            </motion.div>
          </div>

          {/* LADO DIREITO: M (no meio) F (na borda) */}
          <div className="flex-1 flex items-center transform rotate-180 text-[#D6D3C1] justify-between overflow-visible text-right">
            <motion.span
              style={tallLetterStyle}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.7 }}
              className="font-sans font-black text-[18vw]  md:text-[16rem] leading-none text-[#D6D3C1] tracking-tighter opacity-25"
            >F</motion.span>
            
            <motion.span
              style={tallLetterStyle}
              initial={{ x: 150, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
              className="font-sans font-black text-[18vw] md:text-[16rem] leading-none text-[#D6D3C1] tracking-tighter"
            >M</motion.span>
          </div>
        </div>

      
        {/* Botões */}
        <div className="flex flex-col md:flex-row items-center gap-10 mt-12 md:mt-16">
          <a href="https://drive.google.com/file/d/1sZBjvL33HGqoN0k7Gfxia47QkiDfq-pv/view" download className="px-12 py-3 bg-[#c2b180] rounded-full font-mono text-[0.75rem] text-[#050f0b] font-bold uppercase transition-transform hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
            Download CV
          </a>
          <a href="#contact" className="group font-mono text-[0.75rem] tracking-[0.2em] text-[#c2b180] font-bold hover:opacity-70 transition-all border-b-2 border-[#c2b180]/20 pb-1 flex items-center gap-2">
            ENTRE EM CONTATO <span className="group-hover:translate-x-1.5 transition-transform">→</span>
          </a>
        </div>
      </div>

      {/* Marquee no rodapé (Absoluto) */}
      <div className="absolute bottom-6 left-0 right-0 overflow-hidden border-t border-[#c2b180]/10 py-4 z-10">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          {[1, 2].map(n => (
            <span key={n} className="font-mono text-[0.6rem] tracking-[0.5em] text-[#c2b180]/20 uppercase pr-12">
              Insight • Strategy • Analysis • Engineering • Visualization • Predictive • Big Data • Machine Learning •
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}