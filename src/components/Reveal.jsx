import { useEffect, useRef } from 'react'

/* The one reveal grammar — "append to log". Adds .in once when the element
   enters the viewport; CSS in index.css draws the hairline (.draw-rule) and
   fades up children marked .reveal-item (staggered via inline --i).
   Scroll triggers fire once; revisiting a section does not replay. */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
