import { Code2, Lightbulb, Rocket, Users } from 'lucide-react'
import React from 'react'

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code that stands the test of time.'
    },
    {
      icon: Rocket,
      title: 'Performance',
      description: 'Optimizing for speed and delivering lightning-fast user experiences.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with teams to bring ideas to life.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Staying ahead with latest technologies and best practices.'
    }
  ]
  return (
    <section id='about' className='py-32 relative overflow-hidden'>
      <div className='container mx-auto px-6 relative z-10'>
        <div className='grid lg:grid-cols-2 gap-16 items-center'>
          <div className='space-y-8'>
            <div className='animate-fade-in'>
              <span className='text-[red] text-sm font-medium tracking-wider uppercase'>About Me</span>
            </div>
            <h2 className='text-4xl md:text-5xl font-bold leading-tight animate-fade-in animate-delay-300 text-[#20b2a6]'>Building the future, <span className='font-serif italic font-normal text-white'>one component at a time.</span></h2>

            <div className='space-y-4 text-[#7a8491] animate-fade-in animate-delay-400'>
              <p>
                I’m a passionate Computer Science student who enjoys turning ideas into real, interactive experiences on the web. My focus is on building clean, responsive interfaces with strong attention to detail, performance, and user experience. I enjoy solving problems through code and constantly experimenting with new tools, animations, and design patterns to create projects that feel modern and meaningful.
              </p>
              <p>
                Over time, I’ve worked on different projects that helped me grow both technically and creatively. From designing user interfaces to structuring scalable components, I like balancing logic with aesthetics. I believe learning never stops, so I’m always exploring new technologies, improving my coding practices, and refining the way I approach development challenges.
              </p>
              <p>
                Beyond coding, I see creativity as an important part of everything I build. Whether it’s designing layouts, thinking about storytelling through projects, or shaping ideas into something practical, I try to bring originality into my work. My goal is to keep evolving as a developer while creating experiences that are simple, engaging, and impactful.
              </p>
            </div>

            <div className='glass rounded-2xl p-6 glow-border animate-fade-in animate-delay-600'>
              <p className='text-lg font-medium italic text-[#f0f2f5]'>
                “I enjoy building modern web experiences that combine clean design with efficient code. I’m always curious to learn new technologies, improve my problem-solving skills, and create projects that feel both meaningful and impactful.”
              </p>
            </div>
          </div>

          <div className='grid sm:grid-cols-3 gap-6'>
            {highlights.map((item, idx) => (
              <div key={idx} className='glass p-6 rounded-2xl animate-fade-in' style={{animationDelay: `${(idx + 1) * 100}ms`}}>
                <div className='w-12 h-12 rounded-xl bg-[#20b2a6]/10 flex items-center justify-center mb-4 hover:bg-[#20b2a6]/20'><item.icon className='w-6 h-6 text-[#20b2a6]' /></div>
                <h3 className='text-lg font-semibold mb-2'>{item.title}</h3>
                <p className='text-sm text-[#7a8491]'>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
