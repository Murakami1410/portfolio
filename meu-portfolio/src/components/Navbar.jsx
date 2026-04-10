import { motion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'

export default function Navbar() {
  const { isDark, toggle } = useTheme()

  return (
    
    <motion.nav
      initial={{ opacity:0, y:-20 }}
      animate={{ opacity:1, y:0 }}
      transition={{ duration:.8, delay:1.5 }}
      style={{
        position:'fixed',top:0,left:0,right:0,
        zIndex:100,
        display:'flex',alignItems:'center',justifyContent:'space-between',
        padding:'1.4rem 2.5rem',
        mixBlendMode:'difference',
      }}
    >
      <a href="#hero" style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:'1.35rem', letterSpacing:'.08em', color:'#fff' }}>
        FM
      </a>

      <ul style={{ display:'flex', gap:'2.5rem', listStyle:'none' }}>
        {[['#work','WORK'],['#about','ABOUT'],['#contact','CONTACT']].map(([href,label]) => (
          <li key={href}>
            <a href={href} style={{ fontFamily:'DM Mono,monospace', fontSize:'.62rem', letterSpacing:'.2em', color:'#fff', opacity:.65, transition:'opacity .2s' }}
               onMouseEnter={e=>e.target.style.opacity='1'}
               onMouseLeave={e=>e.target.style.opacity='.65'}>
              {label}
            </a>
          </li>
        ))}
      </ul>

      <button
        onClick={toggle}
        style={{
          display:'flex',alignItems:'center',gap:'.5rem',
          fontFamily:'DM Mono,monospace', fontSize:'.6rem', letterSpacing:'.18em',
          color:'#fff', border:'1px solid rgba(255,255,255,.35)',
          padding:'.38rem .8rem', borderRadius:'2rem',
          background:'transparent', transition:'border-color .2s',
        }}
        onMouseEnter={e=>e.currentTarget.style.borderColor='rgba(255,255,255,.9)'}
        onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(255,255,255,.35)'}
      >
        {isDark
          ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        }
        <span>{isDark ? 'LIGHT' : 'DARK'}</span>
      </button>
    </motion.nav>
  )
}
