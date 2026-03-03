import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { useState } from "react"

const Testimonials = () => {

  const [activeIdx, setActiveIndex] = useState(0) 

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)

  }
  const previous = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const testimonials = [
    {
      quote:
        "Not only is Prakash technically brilliant, but he's also a fantastic communicator and team player. He elevated everyone around him.",
      author: "Mekala Lavan Kumar",
      role: " MERN Faculty at QSpider, Bhubaneswar",
      avatar:
        "Lavan_kumar.jpg",
    },
    {
      quote:
        "Prakash is one of the most talented engineers I've worked with. His attention to detail and ability to translate complex requirements into elegant solutions is remarkable.",
      author: "Prabina Das",
      role: "CTO, CINEQUIRK Pvt Ltd",
      avatar:
        "Prabina.jpg",
    },
    {
      quote:
        "Working with Prakash was a game-changer for our project. He delivered ahead of schedule with code quality that set a new standard for our team.",
      author: "Soumya Prakash Behera",
      role: "Product Manager, CINEQUIRK Pvt Ltd",
      avatar:
        "Soumya.jpg",
    },
    {
      quote:
        "Prakash's expertise in React and TypeScript helped us rebuild our entire frontend in record time. His architectural decisions continue to pay dividends.",
      author: "Deb Prakash",
      role: "Engineering Lead, CINEQUIRK Pvt Ltd",
      avatar:
        "Deb.jpg"
    },
    {
      quote:
        "Prakash doesn’t chase trends, he builds solid foundations. His TypeScript practices reduced bugs and improved team confidence across the frontend.",
      author: "Sanjeev Dash",
      role: "Junior Frontend Developer, CINEQUIRK Pvt Ltd",
      avatar:
        "Sanjeev.jpg"
    }
  ]
  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 w-220 h-220 bg-[red]/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[red] text-sm font-medium tracking-wider uppercase animate-fade-in">What people say</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animate-delay-100 text-[#20b2a6]">kind words from{" "}<span className="font-serif italic text-white">amazing people.</span></h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animate-delay-200">
              <div className="absolute  -top-4 left-8 w-12 h-12 rounded-full bg-[#20b2a6] flex items-center justify-center">
                <Quote className="w-6 h-6 text-[#ffffff]" />
              </div>

              <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">"{testimonials[activeIdx].quote}"</blockquote>

              <div className="flex items-center gap-4">
                <img src={testimonials[activeIdx].avatar} alt={testimonials[activeIdx].author} className="w-14 h-14 rounded-full object-cover ring-2 ring-[red]/20" />
                <div>
                  <div className="font-semibold">{testimonials[activeIdx].author}</div>
                  <div className="text-sm text-[#7a8491]">
                    {testimonials[activeIdx].role}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button className="p-3 rounded-full glass hover:bg-[#20b2a6]/10 hover:text-[#20b2a6] transition-all" onClick={previous}>
                <ChevronLeft/>
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button onClick={() => setActiveIndex(idx)} className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === activeIdx ? 'w-8 bg-[#20b2a6]' : 'bg-[#7a8491]/30 hover:bg-[#7a8491]/50'}`} />
                ))}
              </div>

              <button className="p-3 rounded-full glass hover:bg-[#20b2a6]/10 hover:text-[#20b2a6] transition-all" onClick={next}>
                <ChevronRight/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
