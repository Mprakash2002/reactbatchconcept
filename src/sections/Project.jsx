import { ArrowUpRight, Download, Github } from "lucide-react"
import AnimatedBorderButton from '../components/AnimatedBorderButton'

const Project = () => {
  const projects = [
  {
    title: "CINEQUIRK: Movie Rent & Buy Platform",
    description:
      "A full-featured movie rental and purchase web application where users can explore films, manage watchlists, and securely rent or buy movies through an intuitive and responsive interface.",
    image: "1.png",
    tags: ["React", "MongoDB", "NodeJS"],
    link: "#",
    github: "#",
  },
  {
    title: "Movie Streaming Platform",
    description:
      "A modern movie streaming website where users can browse films, watch trailers, manage watchlists, and enjoy a smooth OTT-style viewing experience with a clean and responsive interface.",
    image: "2.png",
    tags: ["React", "NodeJS", "MongoDB", "Tailwind"],
    link: "#",
    github: "#",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A clean and responsive personal portfolio built with HTML and CSS to showcase projects, skills, and experience with modern layouts and smooth visual styling.",
    image: "3.png",
    tags: ["HTML", "CSS", "Responsive Design"],
    link: "https://omjyotiprakash.netlify.app/",
    github: "#",
  },
  {
    title: "YouTube Clone",
    description:
      "A video streaming platform inspired by YouTube where users can browse videos, search content, and enjoy a responsive layout with a modern media-focused interface.",
    image: "4.png",
    tags: ["React", "YouTube API", "Tailwind CSS", "JavaScript"],
    link: "#",
    github: "#",
  },
  ]

  return (
    <section id="project" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-[red] text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animate-delay-100 text-[#20b2a6]">
            Projects that
            <span className="font-serif italic font-normal text-white"> make an impact.</span>
          </h2>

          <p className="text-[#7a8491] animate-fade-in animate-delay-200">
            A section of my recent work, from complex web application to innovation tools that solve real-world problems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group glass rounded-2xl overflow-hidden animate-fade-in md: row-span-1" style={{animationDelay: `${(idx + 1) * 100}ms`}}>
              <div className="relative overflow-hidden aspect-video">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                {/* MOBILE FULL IMAGE CLICK AREA (ONLY ADDITION) */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 md:hidden z-10"
                />

                <div className="absolute inset-0 bg-linear-to-t from-card via card/50 to-transparent opacity-60 pointer-events-none" />

                {/* DESKTOP HOVER BUTTONS (UNCHANGED) */}
                <div className="absolute inset-0 hidden md:flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href={project.link} className="p-3 rounded-full glass hover:bg-[red] hover:text-[#ffffff] transition-all">
                    <ArrowUpRight className="w-5 h-5 "/>
                  </a>
                  <a href={project.github} className="p-3 rounded-full glass hover:bg-[red] hover:text-[#ffffff] transition-all">
                    <Github className="w-5 h-5 "/>
                  </a>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-[#20b2a6] transition-colors">{project.title}</h3>
                  <ArrowUpRight className="w-5 h-5 text-[#7a8491] group-hover:text-[#20b2a6] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <p className="text-[#7a8491] text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2">{project.tags.map((tag, tagIdx) => (
                  <span key={tagIdx} className="px-4 py-1.5 rounded-full bg-[#1a2329] text-xs font-medium border border-[#242b32]/50 text-[#7a8491] hover:border-[red]/50 hover:text-[#20b2a6] transition-all duration-300">{tag}</span>
                ))}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in animate-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  )
}

export default Project
