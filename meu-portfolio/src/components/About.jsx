import { motion } from 'framer-motion'
import { education } from '../data/content'
import GoldDivider from './GoldDivider'

const up = (i=0) => ({
  hidden:  { opacity:0, y:40 },
  visible: { opacity:1, y:0, transition:{ duration:.85, delay:i*.12, ease:[0.76,0,0.24,1] } },
})

export default function About() {
  return (
    <>
      <GoldDivider symbol="◆" />

      {/* ── Removido fundos fixos e estilos CSS manuais ── */}
      <section id="about" className="py-32 px-10 transition-colors duration-500">
        
        <div className="max-w-[1100px] mx-auto">

          {/* Label header */}
          <motion.div variants={up()} initial="hidden" whileInView="visible" viewport={{ once:true }}
            className="flex justify-between mb-20 pb-6 border-b border-[#c2b180]/25">
            <span className="font-mono text-[0.6rem] tracking-[0.25em] text-[#c2b180]">[ SOBRE ]</span>
            <span className="font-mono text-[0.6rem] tracking-[0.25em] text-[#c2b180]">ABOUT</span>
          </motion.div>

          {/* Statement grande - Adapta a cor ao tema escuro automaticamente */}
          <motion.p variants={up(1)} initial="hidden" whileInView="visible" viewport={{ once:true }}
            className="font-serif text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.2] mb-20 max-w-[820px] text-[#2c2c2c] dark:text-[#e3e1db]">
            Uma trajetória moldada por{' '}
            <em className="text-[#c2b180] font-cursive ">curiosidade,</em>{' '}
            análise e vontade de transformar dados em impacto.
          </motion.p>

          {/* Grid bio + formação */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-28">
            <motion.div variants={up(2)} initial="hidden" whileInView="visible" viewport={{ once:true }}>
              <p className="font-mono text-[0.55rem] tracking-[0.25em] mb-4 opacity-40 uppercase">Abordagem</p>
              <p className="font-mono text-[0.82rem]治疗-relaxed opacity-70 leading-loose text-[#2c2c2c] dark:text-[#e3e1db]">
                Não acredito em dados por dados. Cada análise começa com uma pergunta de negócio e termina com uma decisão mais inteligente. Combino SQL preciso, Python prático e Power BI visual para contar histórias que convencem.
              </p>
            </motion.div>

            <motion.div variants={up(3)} initial="hidden" whileInView="visible" viewport={{ once:true }}>
              <p className="font-mono text-[0.55rem] tracking-[0.25em] mb-4 opacity-40 uppercase">Formação</p>
              {education.map((e,i) => (
                <div key={i} className="mb-6">
                  <p className="font-serif text-[1.15rem] mb-1 text-[#2c2c2c] dark:text-[#e3e1db]">{e.degree}</p>
                  <p className="font-mono text-[0.68rem] opacity-50 tracking-widest">{e.school}</p>
                  <p className="font-mono text-[0.6rem] text-[#c2b180] mt-1 tracking-widest">{e.period} · {e.status}</p>
                </div>
              ))}

              {/* Detalhe em verde escuro */}
              <div className="flex items-center gap-3 mt-8">
                <div className="w-2 h-2 rounded-full bg-[#3d5a47] shrink-0" />
                <p className="font-mono text-[0.6rem] opacity-50 tracking-widest">
                  Estudando continuamente · Certificações em andamento
                </p>
              </div>
            </motion.div>
          </div>

          {/* Trajetória */}
          <motion.p variants={up(4)} initial="hidden" whileInView="visible" viewport={{ once:true }}
            className="font-mono text-[0.55rem] tracking-[0.3em] mb-12 opacity-40">
            TRAJETÓRIA & PROJETOS ACADÊMICOS
          </motion.p>

          {/* Timeline */}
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
              className="grid grid-cols-1 md:grid-cols-[140px,1fr] gap-8 py-10 border-b border-[#c2b180]/10 transition-colors"
              variants={up(5+i)} initial="hidden" whileInView="visible" viewport={{ once:true }}
            >
              <div>
                <p className="font-mono text-[0.6rem] tracking-widest text-[#c2b180] mb-2">{item.period}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map(t => (
                    <span key={t} className="font-mono text-[0.5rem] tracking-widest border border-[#3d5a47]/50 text-[#3d5a47] px-2 py-1 rounded-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-serif text-[1.2rem] mb-3 text-[#2c2c2c] dark:text-[#e3e1db]">{item.title}</p>
                <p className="font-mono text-[0.78rem] leading-relaxed opacity-60 tracking-wide text-[#2c2c2c] dark:text-[#e3e1db]">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    
    </>
  )
}