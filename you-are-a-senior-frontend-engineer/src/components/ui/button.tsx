import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }

export const Button = forwardRef<HTMLButtonElement, Props>(({ className, variant = 'primary', ...props }, ref) => (
  <button ref={ref} className={cn(
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-[#080b18]',
    variant === 'primary' ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-[0_6px_28px_rgba(112,95,255,.4)] hover:-translate-y-0.5 hover:shadow-[0_10px_35px_rgba(112,95,255,.55)]' : 'border border-white/10 bg-white/[.045] text-white hover:border-white/20 hover:bg-white/[.08]', className)} {...props} />
))
Button.displayName = 'Button'
