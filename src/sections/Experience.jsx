const Experience = () => {
  const experiences = [
  {
    period: "2024 — Present",
    role: "Frontend Developer & Student",
    company: "Personal Projects",
    description:
      "Building modern web applications including a movie rental platform, YouTube clone, and portfolio websites. Focused on responsive UI, performance optimization, and clean component architecture using modern frontend tools.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vite", "Git", "REST APIs"],
    current: true,
  },
  {
    period: "2024",
    role: "Web Development Intern",
    company: "QSpider",
    description:
      "Worked on responsive web interfaces and gained practical experience with real-world project structures, debugging, and collaborative development workflows.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "SQL", "Git"],
    current: false,
  },
  {
    period: "2024",
    role: "Tech Intern",
    company: "Be10x",
    description:
      "Enhanced problem-solving skills and explored modern development practices through hands-on technical learning and project-based implementation.",
    technologies: ["JavaScript", "Express.js", "NodeJS", "Web Development"],
    current: false,
  },
  {
    period: "2023 — Present",
    role: "Freelance & Portfolio Development",
    company: "Self-Learning",
    description:
      "Developed multiple full-stack projects including streaming platforms and management systems while expanding backend knowledge with databases and API development.",
    technologies: ["React", "NodeJS", "Express", "MongoDB", "SQL", "Responsive Design"],
    current: false,
  },
]

  return (
    <section id="experience" className="py-32 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-[red]/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <span className="text-[red] text-sm font-medium tracking-wider uppercase animate-fade-in">Career Journey</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animate-delay-100 text-[#20b2a6]">
            Experience that{' '}
            <span className="font-serif italic font-normal text-white">
              speaks volumes.
            </span>
          </h2>

          <p className="text-[#7a8491] animate-fade-in animate-delay-200">
            Worked on building modern web applications and improving user interfaces with a focus on clean design, responsive layouts, and efficient code. Gained hands-on experience through real projects, strengthening both frontend and backend development skills.
          </p>
        </div>

        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-[red]/70 via-[red]/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          <div className="space-y-12 ">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative grid md:grid-cols-2 gap-8 animate-fade-in" style={{ animationDelay: `${(idx + 1) * 150}ms` }}>
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-[red] rounded-full -translate-x-1/2 ring-4 z-10">
                  {exp.current && <span className="absolute inset-0 rounded-full bg-[red] animate-ping" />}
                </div>

                <div className={`pl-8 md:pl-0 ${idx % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:col-start-2 md:pl-16'}`}>
                  <div className="glass p-6 rounded-2xl border border-[red]/30 hover:border-[red]/50 transition-all duration-500 ">
                    <span className="text-sm text-[#20b2a6] font-medium">{exp.period}</span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-[#7a8491]">{exp.company}</p>
                    <p className="text-sm text-[#7a8491] mt-4 ">{exp.description}</p>
                    <div className={`flex flex-wrap gap-2 mt-4 ${idx % 2 === 0 ? 'md:justify-end' : ''}`}>{exp.technologies.map((tech, techIdx) => (
                      <span key={techIdx} className="px-3 py-1 bg-[#1a2329] text-xs rounded-full text-[#7a8491]">{tech}</span>
                    ))}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
