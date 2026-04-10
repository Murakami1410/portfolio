import { motion } from 'framer-motion'
import { competencies, tools } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" style={{ padding:'8rem 0' }}>
      <div style={{ padding:'0 2.5rem', maxWidth:1100, margin:'0 auto' }}>

        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}
          style={{ display:'flex', justifyContent:'space-between', marginBottom:'4rem',
            paddingBottom:'1.5rem', borderBottom:'1px solid rgba(194,177,128,.2)' }}>
          <span style={{ fontFamily:'DM Mono', fontSize:'.6rem', letterSpacing:'.25em', color:'#c2b180' }}>[ FERRAMENTAS ]</span>
          <span style={{ fontFamily:'DM Mono', fontSize:'.6rem', letterSpacing:'.25em', color:'#c2b180' }}>SKILLS</span>
        </motion.div>

        <motion.p initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}
          transition={{ duration:.9, delay:.1 }}
          style={{ fontFamily:'DM Serif Display,serif', fontSize:'clamp(2rem,4vw,3.5rem)', lineHeight:1.2, marginBottom:'5rem' }}>
          Ferramentas precisas,{' '}
          <em style={{ color:'#c2b180' }}>insights que convencem.</em>
        </motion.p>
      </div>

      {/* Marquee duplo */}
      <div style={{ overflow:'hidden', borderTop:'1px solid rgba(194,177,128,.12)',
        borderBottom:'1px solid rgba(194,177,128,.12)', padding:'1.1rem 0', marginBottom:'5rem' }}>
        <motion.div style={{ display:'flex', whiteSpace:'nowrap' }}
          animate={{ x:['0%','-50%'] }} transition={{ duration:38, repeat:Infinity, ease:'linear' }}>
          {[...tools,...tools].map((t,i) => (
            <span key={i} style={{ fontFamily:'DM Mono', fontSize:'.6rem', letterSpacing:'.22em',
              color:'#c2b180', opacity:.3, paddingRight:'2.5rem', flexShrink:0 }}>{t} ·</span>
          ))}
        </motion.div>
        <motion.div style={{ display:'flex', whiteSpace:'nowrap', marginTop:'.55rem' }}
          animate={{ x:['-50%','0%'] }} transition={{ duration:32, repeat:Infinity, ease:'linear' }}>
          {[...tools,...tools].map((t,i) => (
            <span key={i} style={{ fontFamily:'DM Mono', fontSize:'.6rem', letterSpacing:'.22em',
              color:'#c2b180', opacity:.18, paddingRight:'2.5rem', flexShrink:0 }}>{t} ·</span>
          ))}
        </motion.div>
      </div>

      {/* Lista competências */}
      <div style={{ padding:'0 2.5rem', maxWidth:1100, margin:'0 auto' }}>
        {competencies.map((c,i) => (
          <motion.div key={i}
            initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ duration:.6, delay:i*.07 }}
            whileHover={{ paddingLeft:'1.5rem' }}
            style={{ display:'flex', alignItems:'center', gap:'1.5rem',
              padding:'1.5rem 0', borderBottom:'1px solid rgba(194,177,128,.1)',
              transition:'padding-left .35s ease', cursor:'default' }}
          >
            <span style={{ fontFamily:'DM Mono', fontSize:'.55rem', letterSpacing:'.15em',
              color:'#c2b180', opacity:.45, flexShrink:0, width:22 }}>{c.num}</span>
            <span style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:'clamp(1.4rem,2.8vw,2.2rem)',
              letterSpacing:'.02em', flex:1 }}>{c.name}</span>
            <span style={{ height:1, flex:1, maxWidth:180, background:'rgba(194,177,128,.18)' }}/>
            <span style={{ width:6, height:6, borderRadius:'50%', background:'#3d5a47', opacity:.6, flexShrink:0 }}/>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
