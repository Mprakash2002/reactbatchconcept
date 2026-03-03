import { ArrowRight, ChevronDown, Download, Github, Instagram, Linkedin } from 'lucide-react'
import Button from '../components/Button'
import AnimatedBorderButton from '../components/AnimatedBorderButton'
import PROFILE from '../assets/profile.jpg'
import { TbBrandReact } from 'react-icons/tb'

const Hero = () => {
  const skills = [
    'React js',
    'Next js',
    'HTML',
    'TypeScript',
    'Node. js',
    'MongoDB',
    'CSS',
    'Tailwind CSS',
    'Bootstrap',
    'Figma',
    'Git',
    'GitHub Actions'
  ]
  return (
    <section className='relative min-h-screen flex items-center overflow-hidden'>
      <div className='absolute inset-0'>
        <img src="/hero-background.png" alt="hero-bg" className='w-full h-full object-cover opacity-40' />
        <div className='absolute inset-0 bg-linear-to-b from-[#0f1418]/20 via-[#0f1418]/80 to-[#0f1418]' />
      </div>

      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        {[...Array(45)].map((_, i) => (
          <div
            key={i}
            className='absolute w-1.5 h-1.5 rounded-full opacity-60'
            style={{
              backgroundColor: 'red',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className='container mx-auto px-6 pt-32 pb-20 relative z-10'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <div className='space-y-8'>

            <div className='animate-fade-in'>
              <span className='inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[#20b2a6]'>
                <span className='w-2 h-2 bg-[red] rounded-full animate-pulse' />
                Web Developer <TbBrandReact className='animate-[spin_10s_linear_infinite] text-[skyblue] text-2xl' /> React Specialist
              </span>
            </div>

            <div className='space-y-4'>
              <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animate-delay-100'>
                Crafting <span className='text-[#20b2a6] glow-text'>digital</span>
                <br />
                experiences with
                <br />
                <span className='font-serif italic font-normal text-white'>
                  precision.
                </span>
              </h1>

              <p className='text-lg text-[#7a8491] max-w-lg animate-fade-in animate-delay-200'>
                Hi, I'm OM Jyoti Prakash - a software engineer specializing in React, TypeScript, and Next js.
                I build scalable, performant web applications that users love.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <a href="#contact">
                <Button size='lg'>
                  Contact Me <ArrowRight className='w-5 h-5' />
                </Button>
              </a>
              <a href="CV.pdf" download>
                <AnimatedBorderButton>
                  <Download className="w-5 h-5" />Download CV
                </AnimatedBorderButton>
              </a>
            </div>

            <div className='flex items-center gap-4 animate-fade-in animate-delay-400'>
              <span className='text-sm text-[#7a8491]'>Follow me</span>
              {[
                { icon: Github, href: 'https://github.com/Mprakash2002' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/omjyotiprakash' },
                { icon: Instagram, href: 'https://www.instagram.com/_m.prakash__' }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className='p-2 rounded-full glass hover:bg-[red] hover:text-black transition-all duration-500'
                >
                  <social.icon className='w-5 h-5' />
                </a>
              ))}
            </div>
          </div>

          <div className='relative animate-fade-in animate-delay-300'>
            <div className='relative max-w-md mx-auto'>
              <div className='absolute inset-0 rounded-3xl bg-linear-to-br from-[red]/30 via-transparent to-[red]/10 blur-2xl animate-pulse' />
              <div className='relative glass rounded-3xl p-2 glow-border'>
                <img src={PROFILE} alt="OM JYOTI PRAKASH" className='w-full aspect-4/5 object-cover rounded-2xl' />
                <div className='absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float'>
                  <div className='flex items-center gap-3'>
                    <div className='w-3 h-3 bg-green-500 rounded-full animate-pulse' />
                    <span className='text-sm font-medium'>Available for work</span>
                  </div>
                </div>

                {/* <div className='absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animate-delay-500'>
                  <div className='text-2xl font-bold text-[#20b2a6]'>Fresher</div>
                  <div className='text-xs text-[#7a8491]'>Years Exp.</div>
                </div> */}
              </div>
            </div>
          </div>
        </div>

        <div className='mt-20 animate-fade-in animate-delay-600'>
          <p className='text-sm text-[#7a8491] mb-6 text-center'>Technologies I work with</p>
          <div className='relative overflow-hidden'>
            <div className='flex animate-marquee'>
              {[...skills, ...skills].map((skill, idx) => (
              <div key={idx} className='shrink-0 px-8 py-4'>
                <span className='text-xl font-semibold  text-[#7a8491]/50 hover:text-[#7a8491] transition-colors'>{skill}</span>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>


      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animate-delay-800">
        <a href="#about" className="flex flex-col items-center gap-2 text-[#7a8491] hover:text-[#20b2a6] transition-colors group">
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  )
}

export default Hero
