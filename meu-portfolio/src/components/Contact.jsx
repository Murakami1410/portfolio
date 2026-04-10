import { motion } from 'framer-motion'
import { profile } from '../data/content'
import GoldDivider from './GoldDivider'

const links = [
  { label:'EMAIL',    sub: 'seuemail@email.com',    href:`mailto:${profile.email}` },
  { label:'LINKEDIN', sub: '/in/felipe-murakami',   href: profile.linkedin },
  { label:'GITHUB',   sub: '/felipemurakami',        href: profile.github },
  { label:'CURRÍCULO',sub: 'DOWNLOAD PDF',           href:'#' },
]

export default function Contact() {
  const words = ['VAMOS','trabalhar','JUNTOS']
  const isItalic = [false, true, false]

  return (
    <>
      <GoldDivider symbol="◆" />

      <section id="contact" style={{ padding:'8rem 2.5rem 0', minHeight:'100vh',
        display:'flex', flexDirection:'column', justifyContent:'space-between' }}>

        <div style={{ maxWidth:1100, margin:'0 auto', width:'100%' }}>
          <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
            style={{ display:'flex', justifyContent:'space-between', marginBottom:'4rem',
              paddingBottom:'1.5rem', borderBottom:'1px solid rgba(194,177,128,.2)' }}>
            <span style={{ fontFamily:'DM Mono', fontSize:'.6rem', letterSpacing:'.25em', color:'#c2b180' }}>[ CONTATO ]</span>
            <span style={{ fontFamily:'DM Mono', fontSize:'.6rem', letterSpacing:'.25em', color:'#c2b180' }}>CONTACT</span>
          </motion.div>

          {/* Texto grande */}
          <div style={{ lineHeight:.9, marginBottom:'5rem' }}>
            {words.map((w,i) => (
              <div key={i} style={{ overflow:'hidden' }}>
                <motion.p
                  initial={{ y:'100%' }} whileInView={{ y:0 }} viewport={{ once:true }}
                  transition={{ duration:.9, delay:i*.1, ease:[0.76,0,0.24,1] }}
                  style={{
                    fontFamily: isItalic[i] ? 'DM Serif Display,serif' : 'Bebas Neue,sans-serif',
                    fontStyle: isItalic[i] ? 'italic' : 'normal',
                    fontSize: isItalic[i] ? 'clamp(3.5rem,11vw,10rem)' : 'clamp(5rem,14vw,13rem)',
                    color: isItalic[i] ? 'rgba(194,177,128,.55)' : 'inherit',
                    display:'block',
                  }}
                >{w}</motion.p>
              </div>
            ))}
          </div>

          {/* Links */}
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }}
            viewport={{ once:true }} transition={{ duration:.8, delay:.3 }}
            style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',
              borderTop:'1px solid rgba(194,177,128,.15)' }}>
            {links.map(l => (
              <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined}
                style={{ display:'flex', flexDirection:'column', gap:'.5rem',
                  padding:'2rem 1.5rem', borderRight:'1px solid rgba(194,177,128,.12)',
                  fontFamily:'DM Mono', transition:'background .3s' }}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(194,177,128,.04)'}
                onMouseLeave={e=>e.currentTarget.style.background='transparent'}
              >
                <span style={{ fontSize:'.9rem', opacity:.4, transition:'transform .3s, opacity .3s' }}
                  onMouseEnter={e=>{ e.currentTarget.style.transform='translate(4px,-4px)'; e.currentTarget.style.opacity='1' }}
                  onMouseLeave={e=>{ e.currentTarget.style.transform=''; e.currentTarget.style.opacity='.4' }}>→</span>
                <span style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:'1.65rem', letterSpacing:'.03em' }}>{l.label}</span>
                <span style={{ fontSize:'.58rem', letterSpacing:'.12em', opacity:.35 }}>{l.sub}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Footer */}
        <footer style={{ display:'flex', justifyContent:'space-between', alignItems:'center',
          padding:'2rem 0', borderTop:'1px solid rgba(194,177,128,.12)', marginTop:'5rem',
          fontFamily:'DM Mono', fontSize:'.58rem', letterSpacing:'.15em', opacity:.3 }}>
          <span>[FELIPE MURAKAMI © 2025]</span>
          <button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}
            style={{ fontFamily:'DM Mono', fontSize:'.58rem', letterSpacing:'.15em',
              opacity:.5, transition:'opacity .2s' }}
            onMouseEnter={e=>e.currentTarget.style.opacity='1'}
            onMouseLeave={e=>e.currentTarget.style.opacity='.5'}>
            BACK TO TOP ↑
          </button>
          <span>[FEITO COM DADOS E CAFÉ]</span>
        </footer>
      </section>
    </>
  )
}
