import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

/* Elemento visual que aparece durante a transição entre About e Projects.
   Controla opacidade, escala e rotação via scroll. */
export default function ScrollBridge() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, { stiffness:80, damping:20 })

  const opacity  = useTransform(smooth, [0,.15,.5,.85,1], [0,1,1,1,0])
  const scale    = useTransform(smooth, [0,.2,.5,.8,1],   [0.3,1,1.15,1,0.3])
  const rotate   = useTransform(smooth, [0,1], [0, 180])
  const y        = useTransform(smooth, [0,1], ['-20%', '20%'])
  const blob1    = useTransform(smooth, [0,1], [0, 360])
  const lineW    = useTransform(smooth, [0,.3,.7,1], ['0%','100%','100%','0%'])
  const textOp   = useTransform(smooth, [0,.2,.8,1], [0,1,1,0])

  const paths = [
    'M40,-55C52,-45,62,-30,65,-14C68,3,64,20,56,34C48,48,35,59,20,65C5,70,-12,70,-27,64C-42,57,-55,44,-62,28C-69,12,-70,-7,-64,-23C-58,-39,-46,-53,-31,-60C-17,-67,0,-68,14,-63C28,-58,28,-65,40,-55Z',
    'M36,-52C47,-42,56,-28,61,-12C66,4,67,21,61,35C55,50,42,61,27,67C12,73,-5,73,-20,68C-36,62,-50,50,-59,35C-67,19,-70,0,-66,-17C-62,-34,-52,-49,-38,-57C-25,-66,-8,-68,7,-66C22,-64,25,-62,36,-52Z',
  ]

  return (
    <div ref={ref} style={{ position:'relative', height:'50vh', overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center' }}>

      {/* Linhas horizontais que se expandem */}
      <motion.div style={{ position:'absolute', top:'50%', left:0, height:'1px', background:'#c2b180', opacity:.3, width:lineW }} />
      <motion.div style={{ position:'absolute', top:'50%', right:0, height:'1px', background:'#c2b180', opacity:.3, width:lineW, transformOrigin:'right' }} />

      {/* Esfera central com morphing */}
      <motion.div style={{ opacity, scale, y, rotate }}>
        <motion.svg
          width="160" height="160"
          viewBox="-90 -90 180 180"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Anel externo */}
          <motion.circle cx="0" cy="0" r="75" fill="none" stroke="#c2b180" strokeWidth=".5" opacity=".3"
            style={{ rotate: blob1 }} />
          <motion.circle cx="0" cy="0" r="60" fill="none" stroke="#c2b180" strokeWidth=".3" opacity=".15" />

          {/* Blob interno */}
          <motion.path
            fill="#c2b180"
            fillOpacity=".18"
            animate={{ d: paths }}
            transition={{ duration:5, repeat:Infinity, repeatType:'mirror', ease:'easeInOut' }}
          />

          {/* Cruz central */}
          <line x1="-12" y1="0" x2="12" y2="0" stroke="#c2b180" strokeWidth=".8" opacity=".5" />
          <line x1="0" y1="-12" x2="0" y2="12" stroke="#c2b180" strokeWidth=".8" opacity=".5" />
          <circle cx="0" cy="0" r="2.5" fill="#c2b180" opacity=".7" />

          {/* Pontos cardeais */}
          {[0,90,180,270].map(deg => (
            <circle key={deg}
              cx={Math.cos((deg*Math.PI)/180)*72}
              cy={Math.sin((deg*Math.PI)/180)*72}
              r="2" fill="#c2b180" opacity=".4"
            />
          ))}
        </motion.svg>
      </motion.div>

      {/* Texto vertical */}
      <motion.div
        style={{
          position:'absolute', opacity:textOp,
          writing:'vertical-rl', textOrientation:'mixed',
          fontFamily:'DM Mono,monospace', fontSize:'.55rem',
          letterSpacing:'.25em', color:'#c2b180', opacity:.35,
          left:'50%', top:'20%', transform:'translateX(-50%)',
          whiteSpace:'nowrap',
        }}
      >
        ─ FEATURED PROJECTS ─
      </motion.div>
    </div>
  )
}
