import Button from '../components/Button'
import LOGO from '../assets/Logo.png'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [dark, setDark] = useState(document.documentElement.classList.contains("dark"))

  const rootRef = useRef(document.documentElement)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleTheme = () => {
    rootRef.current.classList.toggle("dark")
    setDark(!dark)
  }

  const navLinks = [
    { href: '#about', lable: 'About'},
    { href: '#project', lable: 'Projects'},
    { href: '#experience', lable: 'Experience'},
    { href: '#testimonials', lable: 'Testimonials'}
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 transition-all duration-500 ${isScrolled ? 'glass-strong py-3' : 'bg-transparent py-5'} z-50`}>
      <nav className='container mx-auto px-6 flex items-center justify-between'>
        <a href='https://omjyotiprakashportfolio.netlify.app/'>
          <img src={LOGO} alt="Logo" className='h-10 w-auto object-contain hover:scale-105 transition-transform duration-200 rounded-sm shadow-sm' />
        </a>

        <div className='hidden md:flex items-center gap-1'>
          <div className='glass rounded-full px-2 py-1 flex items-center gap-1'>
            {navLinks.map((link, index) => {
              return (
                <a href={link.href} key={index} onClick={() => setIsMobileMenuOpen(false)} className='px-4 py-2 text-sm text-[#7a8491] hover:text-[#f0f2f5] rounded-full hover:bg-[#1a2329] transition-colors'>
                  {link.lable}
                </a>
              )
            })}
          </div>
        </div>

        {/* DESKTOP RIGHT SIDE */}
        <div className='hidden md:flex items-center gap-3'>

          {/* THEME BUTTON DESKTOP */}
          <button
            onClick={toggleTheme}
            className='glass p-2 rounded-full hover:scale-105 transition'
          >
            {dark ? <Sun size={18}/> : <Moon size={18}/>}
          </button>

          <a href="#contact">
            <Button onClick={() => setIsMobileMenuOpen(false)}>Contact Me</Button>
          </a>
        </div>

        {/* MOBILE RIGHT SIDE */}
        <div className="md:hidden flex items-center gap-2">

          {/* THEME BUTTON MOBILE */}
          <button
            onClick={toggleTheme}
            className='glass p-2 rounded-full hover:scale-105 transition'
          >
            {dark ? <Sun size={18}/> : <Moon size={18}/>}
          </button>

          {/* MENU BUTTON */}
          <button
            className='p-2 text-[#f0f2f5] cursor-pointer'
            onClick={() => {setIsMobileMenuOpen((prev) => !prev)}}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className='md:hidden glass-strong bg-[#0f1419] animate-fade-in'>
          <div className='container mx-auto px-6 py-6 flex flex-col gap-4'>
            {navLinks.map((link, index) => {
              return (
                <a
                  href={link.href}
                  key={index}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className='text-lg text-[#7a8491] hover:text-[#f0f2f5] py-2'
                >
                  {link.lable}
                </a>
              )
            })}

            <a href="#contact">
              <Button onClick={() => setIsMobileMenuOpen(false)}>Contact Me</Button>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar