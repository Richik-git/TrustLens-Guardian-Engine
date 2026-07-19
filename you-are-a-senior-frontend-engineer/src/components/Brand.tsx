import { ShieldCheck } from 'lucide-react'

export function Brand() {
  return <a href="#top" className="group inline-flex items-center gap-2.5" aria-label="TrustLens home">
    <span className="grid size-9 place-items-center rounded-xl border border-indigo-300/20 bg-indigo-400/10 text-indigo-300 shadow-[0_0_22px_rgba(120,110,255,.25)]"><ShieldCheck className="size-5" strokeWidth={2.2} /></span>
    <span className="text-[17px] font-semibold tracking-tight text-white">Trust<span className="text-indigo-300">Lens</span></span>
  </a>
}
