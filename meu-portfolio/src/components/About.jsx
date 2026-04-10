import { motion } from 'framer-motion'
import { profile, education } from '../data/content'
import GoldDivider from './GoldDivider'

const up = (i=0) => ({
  hidden:  { opacity:0, y:40 },
  visible: { opacity:1, y:0, transition:{ duration:.85, delay:i*.12, ease:[0.76,0,0.24,1] } },
})

/* Seção invertida — escura no dark mode, clara no light */
const sectionStyle = {
  padding:'8rem 2.5rem',
  transition:'background .6s, color .6s',
}

export default function About() {
  return (
    <>
      <GoldDivider symbol="◆" />

      <section id="about" style={sectionStyle} className="about-section">
        <style>{`
          body:not(.light) .about-section { background:#e3e1db; color:#2c2c2c; }
          body.light       .about-section { background:#2c2c2c; color:#e3e1db; }
          body:not(.light) .about-section .faint { color:rgba(44,44,44,.4); }
          body.light       .about-section .faint { color:rgba(227,225,219,.4); }
          body:not(.light) .about-section .border-row { border-bottom-color:rgba(44,44,44,.1); }
          body.light       .about-section .border-row { border-bottom-color:rgba(227,225,219,.1); }
          body:not(.light) .about-section .gold-sym-bg { background:#e3e1db; }
          body.light       .about-section .gold-sym-bg { background:#2c2c2c; }
        `}</style>

        <div style={{ maxWidth:1100, margin:'0 auto' }}>

          {/* Label header */}
          <motion.div variants={up()} initial="hidden" whileInView="visible" viewport={{ once:true }}
            style={{ display:'flex', justifyContent:'space-between', marginBottom:'5rem',
              paddingBottom:'1.5rem', borderBottom:'1px solid rgba(194,177,128,.25)' }}>
            <span style={{ fontFamily:'DM Mono', fontSize:'.6rem', letterSpacing:'.25em', color:'#c2b180' }}>[ SOBRE ]</span>
            <span style={{ fontFamily:'DM Mono', fontSize:'.6rem', letterSpacing:'.25em', color:'#c2b180' }}>ABOUT</span>
          </motion.div>

          {/* Statement grande */}
          <motion.p variants={up(1)} initial="hidden" whileInView="visible" viewport={{ once:true }}
            style={{ fontFamily:'DM Serif Display,serif', fontSize:'clamp(2.2rem,4.5vw,4rem)', lineHeight:1.2, marginBottom:'5rem', maxWidth:820 }}>
            Uma trajetória moldada por{' '}
            <em style={{ color:'#c2b180' }}>curiosidade,</em>{' '}
            análise e vontade de transformar dados em impacto.
          </motion.p>

          {/* Grid bio + formação */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', marginBottom:'7rem' }}>
            <motion.div variants={up(2)} initial="hidden" whileInView="visible" viewport={{ once:true }}>
              <p className="faint" style={{ fontFamily:'DM Mono', fontSize:'.55rem', letterSpacing:'.25em', marginBottom:'1rem' }}>ABORDAGEM</p>
              <p style={{ fontFamily:'DM Mono', fontSize:'.82rem', lineHeight:1.85, opacity:.68, letterSpacing:'.02em' }}>
                Não acredito em dados por dados. Cada análise começa com uma pergunta de negócio e termina com uma decisão mais inteligente. Combino SQL preciso, Python prático e Power BI visual para contar histórias que convencem.
              </p>
            </motion.div>

            <motion.div variants={up(3)} initial="hidden" whileInView="visible" viewport={{ once:true }}>
              <p className="faint" style={{ fontFamily:'DM Mono', fontSize:'.55rem', letterSpacing:'.25em', marginBottom:'1rem' }}>FORMAÇÃO</p>
              {education.map((e,i) => (
                <div key={i} style={{ marginBottom:'1.5rem' }}>
                  <p style={{ fontFamily:'DM Serif Display,serif', fontSize:'1.15rem', marginBottom:'.3rem' }}>{e.degree}</p>
                  <p style={{ fontFamily:'DM Mono', fontSize:'.68rem', opacity:.45, letterSpacing:'.08em' }}>{e.school}</p>
                  <p style={{ fontFamily:'DM Mono', fontSize:'.6rem', color:'#c2b180', opacity:.7, marginTop:'.2rem', letterSpacing:'.1em' }}>{e.period} · {e.status}</p>
                </div>
              ))}

              {/* Detalhe em verde escuro */}
              <div style={{ display:'flex', alignItems:'center', gap:'.75rem', marginTop:'2rem' }}>
                <div style={{ width:8, height:8, borderRadius:'50%', background:'#3d5a47', flexShrink:0 }} />
                <p style={{ fontFamily:'DM Mono', fontSize:'.6rem', opacity:.45, letterSpacing:'.1em' }}>
                  Estudando continuamente · Certificações em andamento
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── TRAJETÓRIA / PROJETOS ACADÊMICOS ── */}
          <motion.p variants={up(4)} initial="hidden" whileInView="visible" viewport={{ once:true }}
            className="faint"
            style={{ fontFamily:'DM Mono', fontSize:'.55rem', letterSpacing:'.3em', marginBottom:'3rem' }}>
            TRAJETÓRIA & PROJETOS ACADÊMICOS
          </motion.p>

          {/* Timeline sem caixas — linhas contínuas */}
          {[
            {
              period: '2024 — Atual',
              title:  'Projetos Pessoais de Dados',
              desc:   'Desenvolvimento de dashboards em Power BI, análises exploratórias com Python e Pandas, e automações com SQL. Foco em casos reais de negócio para construir portfólio sólido.',
              tags:   ['Power BI','Python','SQL'],
            },
            {
              period: '2023',
              title:  'Formação em SQL & BI',
              desc:   'Aprofundamento em SQL (joins, subqueries, window functions), Power BI (DAX, modelagem estrela) e Excel avançado (tabelas dinâmicas, Power Query). Projetos de análise de vendas e financeiro.',
              tags:   ['SQL','Power BI','Excel'],
            },
            {
              period: '2022',
              title:  'Início da Graduação + Fundamentos',
              desc:   'Início do curso de Análise e Desenvolvimento de Sistemas. Primeiros contatos com banco de dados relacional, lógica de programação e Python. Projetos introdutórios de análise de dados.',
              tags:   ['Python','PostgreSQL','Lógica'],
            },
          ].map((item,i) => (
            <motion.div key={i}
              className="border-row"
              variants={up(5+i)} initial="hidden" whileInView="visible" viewport={{ once:true }}
              style={{
                display:'grid', gridTemplateColumns:'140px 1fr',
                gap:'2rem', padding:'2.5rem 0',
                borderBottom:'1px solid rgba(44,44,44,.1)',
              }}
            >
              <div>
                <p style={{ fontFamily:'DM Mono', fontSize:'.6rem', letterSpacing:'.1em', color:'#c2b180', opacity:.8, marginBottom:'.5rem' }}>{item.period}</p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'.4rem' }}>
                  {item.tags.map(t => (
                    <span key={t} style={{
                      fontFamily:'DM Mono', fontSize:'.52rem', letterSpacing:'.12em',
                      border:'1px solid rgba(61,90,71,.5)', color:'#3d5a47',
                      padding:'.2rem .5rem', borderRadius:'2px',
                    }}>{t}</span>
                  ))}
                </div>
              </div>
              <div>
                <p style={{ fontFamily:'DM Serif Display,serif', fontSize:'1.2rem', marginBottom:'.75rem' }}>{item.title}</p>
                <p style={{ fontFamily:'DM Mono', fontSize:'.78rem', lineHeight:1.8, opacity:.6, letterSpacing:'.02em' }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <GoldDivider symbol="◇" />
    </>
  )
}
