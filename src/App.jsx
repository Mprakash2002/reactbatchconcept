import React from 'react'
import Navbar from './layout/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Project from './sections/Project'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import Testimonials from './sections/Testimonials'
import Footer from './layout/Footer'

const App = () => {
  return (
    <div className='min-h-screen overflow-x-hidden'>
      <Navbar/>
      <main>
        <Hero/>
        <About/>
        <Project/>
        <Experience/>
        <Testimonials/>
        <Contact/>
        <Footer/>
      </main>
    </div>
  )
}

export default App
