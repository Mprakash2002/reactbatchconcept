import { Github, Linkedin, Heart, Instagram } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/Mprakash2002", label: "GitHub" },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/omjyotiprakash', label: "LinkedIn" },
    { icon: Instagram, href: "https://www.instagram.com/_m.prakash__", label: "Instagram" }
  ]
  const footerLinks = [
    { href: "#about", label: "About" },
    { href: "#project", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" }
  ]
  const currentYear = new Date().getFullYear()
  return (
    <footer className="py-12 border-t border-[#242b32]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          <div className="text-center md:text-left">
            <a href="https://omjyotiprakashportfolio.netlify.app/" className="text-xl font-bold tracking-tight">
              M <span className="text-[red]">PRAKASH</span>
            </a>
            <p className="text-sm text-[#7a8491] mt-2">
              © {currentYear} OM JYOTI PRAKASH. All rights reserved.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-[#7a8491] hover:text-[#f0f2f5] transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label} className="p-2 rounded-full glass hover:bg-[red]/75 transition-all">
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
