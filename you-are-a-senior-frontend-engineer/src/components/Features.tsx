import { motion } from 'framer-motion'
import { Activity, BrainCircuit, GitBranch, ScanSearch } from 'lucide-react'

const features = [
  { icon: Activity, title: 'Live Risk Detection', text: 'Score every message as it arrives, before it reaches your model.' },
  { icon: BrainCircuit, title: 'Explainable AI', text: 'Turn security decisions into clear, actionable reasoning your team can trust.' },
  { icon: GitBranch, title: 'Conversation Timeline', text: 'Trace risk across every turn with an audit trail built for investigation.' },
  { icon: ScanSearch, title: 'Multi-turn Attack Detection', text: 'Catch attacks that only emerge when individual messages are seen together.' },
]

export function Features() { return <section id="features" className="relative px-6 py-24 sm:py-32"><div className="mx-auto max-w-6xl"><div className="max-w-2xl"><p className="eyebrow">Security that sees context</p><h2 className="section-title mt-4">Every message matters.<br /><span className="text-gradient">Every turn tells the story.</span></h2><p className="mt-5 text-base leading-7 text-slate-400">TrustLens learns the shape of a conversation, so it can stop the threats ordinary filters miss.</p></div><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{features.map((feature, i) => <motion.article key={feature.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ delay: i * .08 }} className="glass-card group min-h-60 p-6"><span className="grid size-11 place-items-center rounded-xl border border-indigo-300/10 bg-indigo-400/[.09] text-indigo-300 transition group-hover:scale-105 group-hover:bg-indigo-400/[.16]"><feature.icon className="size-5" /></span><h3 className="mt-7 text-base font-semibold text-white">{feature.title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{feature.text}</p></motion.article>)}</div></div></section> }
