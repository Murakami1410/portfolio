import { motion } from 'framer-motion'

export default function GoldDivider({ symbol = '◆' }) {
  return (
    <motion.div
      className="gold-line"
      initial={{ scaleX:0 }}
      whileInView={{ scaleX:1 }}
      viewport={{ once:true }}
      transition={{ duration:1.4, ease:[0.76,0,0.24,1] }}
      style={{ transformOrigin:'left' }}
    >
      <span className="gold-line-sym">{symbol}</span>
    </motion.div>
  )
}
