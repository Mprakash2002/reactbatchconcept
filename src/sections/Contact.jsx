import { AlertCircle, CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react"
import Button from '../components/Button'
import { useState } from "react"
import emailjs from '@emailjs/browser'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setSubmitStatus({ type: null, message: ''})
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if(! serviceId || !templateId || !publicKey){
        throw new Error('EmailJS configuration is missing. Please check your enviroment variables.')
      }

      await emailjs.send(serviceId, templateId, {
        name: formData.name,
        email: formData.email,
        message: formData.message
      }, publicKey)

      setSubmitStatus({
        type: 'success',
        message: "Message sent successfully! I'll get back to you soon."
      })
      setFormData({ name: '', email: '', message: ''})
    } catch (err) {
      console.log('EmailJS error:', err)
      setSubmitStatus({
        type: 'error',
        message: err?.text || err?.message || 'Failed to send message...'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "omjyotiprakash4@gmail.com",
      href: "mailto:omjyotiprakash4@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9348644058",
      href: "tel:+919348644058"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "MIG 385, Bhubaneswar, India",
      href: "https://www.google.com/maps/place/Bahu+Luxury+PG%2FHostel+For+Men/@20.2375622,85.757151,17z/data=!3m1!4b1!4m6!3m5!1s0x3a19a94ae280d57f:0x4fd18dd94563975e!8m2!3d20.2375572!4d85.7597259!16s%2Fg%2F11rwmns9hc?entry=ttu&g_ep=EgoyMDI2MDIxNi4wIKXMDSoASAFQAw%3D%3D"
    }
  ]

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-[red]/5 rounded-full blur-3xl"/>
        <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-64 h-48 sm:h-64 bg-[#f5a623]/5 rounded-full blur-3xl"/>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl sm:max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-[red] text-xs sm:text-sm font-medium tracking-wider uppercase animate-fade-in">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-[#20b2a6]">
            Let's build{" "}
            <span className="font-serif italic font-normal text-white">
              something great.
            </span>
          </h2>
          <p className="text-[#7a8491] text-sm sm:text-base animate-fade-in animation-delay-200 leading-relaxed">
            Have a project in mind? I'd love to hear about it. Send me a message
            and let's discuss how we can work together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 max-w-5xl mx-auto">
          {/* FORM - Mobile Optimized */}
          <div className="glass p-5 sm:p-6 lg:p-8 rounded-3xl border border-[red]/30 animate-fade-in animate-delay-300 order-2 lg:order-1">
            <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <input 
                  id="name" 
                  type="text" 
                  required 
                  placeholder="Your name..." 
                  className="w-full h-12 px-4 text-base bg-[#1a2329] rounded-xl border border-[#242b32] focus:border-[red] focus:ring-1 focus:ring-[red]/50 outline-none transition-all" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <input 
                  id="email" 
                  type="email" 
                  required 
                  placeholder="your@gmail.com" 
                  className="w-full h-12 px-4 text-base bg-[#1a2329] rounded-xl border border-[#242b32] focus:border-[red] focus:ring-1 focus:ring-[red]/50 outline-none transition-all" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  rows={4} 
                  id="message" 
                  required 
                  placeholder="Your message..." 
                  className="w-full min-h-[100px] px-4 py-3 text-base bg-[#1a2329] rounded-xl border border-[#242b32] focus:border-[red] focus:ring-1 focus:ring-[red]/50 outline-none transition-all resize-none" 
                  value={formData.message} 
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              {/* FIXED BUTTON - Perfect Center Alignment */}
              <Button 
                className="w-full h-12 flex items-center justify-center text-base bg-[#20b2a6] hover:bg-[#1a9b94] text-white font-medium rounded-xl transition-all duration-200" 
                type='submit' 
                size="lg" 
                disabled={isLoading}
              >
                { isLoading ? (
                  <span className="flex items-center justify-center w-full h-full">
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2 w-full h-full">
                    Send Message
                    <Send className="w-5 h-5 flex-shrink-0" />
                  </span>
                )}
              </Button>

              {submitStatus.type && (
                <div className={`flex items-start gap-3 p-4 rounded-xl ${submitStatus.type === "success" ? "bg-green-500/10 border border-green-500/20 text-green-400" : "bg-red-500/10 border border-red-500/20 text-red-400"}`}>
                  {submitStatus.type === "success" ? (<CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />) : (<AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />)}
                  <p className="text-sm leading-relaxed">{submitStatus.message}</p>
                </div>
              )}
            </form>
          </div>

          {/* CONTACT INFO - Mobile Optimized */}
          <div className="space-y-4 sm:space-y-6 animate-fade-in animate-delay-400 order-1 lg:order-2">
            <div className="glass p-5 sm:p-6 lg:p-8 rounded-3xl">
              <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
                Contact Information
              </h3>
              <div className="space-y-3 sm:space-y-4">
                {contactInfo.map((item, i) => (
                  <a key={i} href={item.href} className="flex items-start sm:items-center gap-3 sm:gap-4 p-4 rounded-xl hover:bg-[#1a2329] transition-colors group">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#20b2a6]/10 flex items-center justify-center group-hover:bg-[#20b2a6]/20 transition-colors flex-shrink-0 mt-0.5 sm:mt-0">
                      <item.icon className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[red]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs sm:text-sm text-[#7a8491] leading-tight">
                        {item.label}
                      </div>
                      <div className="font-medium text-sm sm:text-base leading-tight truncate">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="glass p-5 sm:p-6 lg:p-8 rounded-3xl border border-green-500/50">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="font-medium text-sm sm:text-base">Currently Available</span>
              </div>
              <p className="text-[#7a8491] text-xs sm:text-sm leading-relaxed">
                I'm currently open to new opportunities and exciting projects.
                Whether you need a full-time engineer or a freelance consultant,
                let's talk!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
