import { motion } from 'framer-motion'

export default function GoldDivider({ symbol = '◈' }) {
  return (
    <div className="relative w-full py-12 flex items-center justify-center px-4 overflow-hidden">
      
      {/* Linha da Esquerda - Fina (1px) */}
      <motion.div
        className="h-[1px] bg-[#c2b180] opacity-30 flex-1"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'right' }}
      />

      {/* Símbolo Central - Sem background (Transparente) */}
      <span className="px-6 text-[#c2b180] font-serif text-xl leading-none bg-transparent">
        {symbol}
      </span>

      {/* Linha da Direita - Fina (1px) */}
      <motion.div
        className="h-[1px] bg-[#c2b180] opacity-30 flex-1"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'left' }}
      />
      
    </div>
  )
}