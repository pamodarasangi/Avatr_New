import { useState, useEffect } from 'react'
import logo from '../assets/Logo/Logo04.png'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 bg-black transition-all duration-500 ${
        scrolled ? 'h-14 md:h-16' : 'h-16 md:h-20'
      }`}
    >
      <div className="h-full flex items-center justify-center px-4">
        <a href="/" className="flex items-center justify-center">
          <img
            src={logo}
            alt="AVATR"
            className={`w-auto object-contain transition-all duration-500 ${
              scrolled ? 'h-8 md:h-10' : 'h-10 md:h-14'
            }`}
          />
        </a>
      </div>
    </nav>
  )
}