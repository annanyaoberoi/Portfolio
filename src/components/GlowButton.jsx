import { Link } from 'react-router-dom'

const base =
  'inline-block cursor-pointer rounded-[3px] font-display font-semibold no-underline transition-all duration-200 ease-game active:translate-y-0 active:scale-[0.98]'

const variants = {
  solid:
    'bg-neon text-void hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(61,245,140,0.35)]',
  outline: 'border border-neon/50 bg-transparent text-neon hover:bg-neon/10',
  amber: 'bg-amber text-void hover:shadow-[0_0_18px_rgba(255,193,94,0.5)]',
  chip: 'border border-neon/40 font-mono text-xs tracking-[1px] text-neon hover:bg-neon/10',
  'chip-amber':
    'border border-amber/40 font-mono text-xs tracking-[1px] text-amber hover:bg-amber/10',
}

const sizes = {
  md: 'px-7 py-3.5 text-[15px] tracking-[2px]',
  sm: 'px-5 py-3 text-[13px] tracking-[2px]',
  chip: 'px-3.5 py-2',
}

export default function GlowButton({
  children,
  to,
  href,
  onClick,
  variant = 'solid',
  size = 'md',
  className = '',
  ...rest
}) {
  const cls = `${base} ${variants[variant]} ${sizes[variant.startsWith('chip') ? 'chip' : size]} ${className}`
  if (to)
    return (
      <Link to={to} onClick={onClick} className={cls} {...rest}>
        {children}
      </Link>
    )
  if (href)
    return (
      <a href={href} onClick={onClick} className={cls} {...rest}>
        {children}
      </a>
    )
  return (
    <button type="button" onClick={onClick} className={`${cls} border-none`} {...rest}>
      {children}
    </button>
  )
}
