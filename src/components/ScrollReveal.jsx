
import { useEffect, useRef, useState } from 'react'

function ScrollReveal({ children }) {
  const revealRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = revealRef.current

    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(element)
        }
      },
      {
        threshold: 0.15,
      }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div
      ref={revealRef}
      className={`scroll-reveal ${visible ? 'reveal-visible' : ''}`}
    >
      {children}
    </div>
  )
}

export default ScrollReveal
