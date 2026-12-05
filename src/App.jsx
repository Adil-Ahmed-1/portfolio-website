import React, { useState, useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import MySkills from './components/My-Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    // Initialize AOS animations
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
    })

    // Set dark mode by default
    document.documentElement.classList.add('dark')

    // SEO: Set default title and meta description
    document.title = 'Adil Khoso - Full Stack Developer & UI/UX Designer | Sindh, Pakistan'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Adil Khoso is a Full Stack Developer from Village Noor Pur, District Naushahro Feroze, Sindh, currently working at Spark Lab Pvt. Ltd., Karachi. 1.5 years experience in React, PHP, Laravel, and WordPress.'
      )
    }
  }, [])

  // SEO: Update title and description based on scroll position (section-based)
  useEffect(() => {
    const sections = [
      {
        id: 'home',
        title: 'Adil Khoso - Full Stack Developer & UI/UX Designer | Sindh, Pakistan',
        description:
          'Adil Khoso is a Full Stack Developer from Village Noor Pur, District Naushahro Feroze, Sindh, currently working at Spark Lab Pvt. Ltd., Karachi. 1.5 years experience in React, PHP, Laravel, and WordPress.',
      },
      {
        id: 'about',
        title: 'About Adil Khoso - Full Stack Developer from Naushahro Feroze, Sindh',
        description:
          'Learn about Adil Khoso - Full Stack Developer at Spark Lab Pvt. Ltd., Karachi. Originally from Village Noor Pur, District Naushahro Feroze, Sindh. CS graduate from Sindh University (2024).',
      },
      {
        id: 'skills',
        title: 'Skills - Adil Khoso | React, PHP, Laravel, WordPress Developer',
        description:
          'Adil Khoso specializes in React, JavaScript, PHP, Laravel, WordPress, Tailwind CSS, and Node.js. Full Stack Developer based in Karachi, Pakistan.',
      },
      {
        id: 'projects',
        title: 'Projects by Adil Khoso - React, PHP, Laravel Developer',
        description:
          'Explore projects by Adil Khoso including E-Commerce Store (React, Tailwind, Firebase), Portfolio Website, and Blog Management System (PHP, MySQL).',
      },
      {
        id: 'contact',
        title: 'Contact Adil Khoso - Full Stack Developer from Sindh, Pakistan',
        description:
          'Get in touch with Adil Khoso for freelance projects, internships, or collaboration. Based in Karachi, originally from Village Noor Pur, District Naushahro Feroze, Sindh.',
      },
    ]

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            document.title = section.title
            const metaDesc = document.querySelector('meta[name="description"]')
            if (metaDesc) {
              metaDesc.setAttribute('content', section.description)
            }
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div
      className={
        darkMode
          ? 'bg-gradient-to-br from-gray-900 via-[#0d182e] to-gray-900 min-h-screen'
          : 'bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen'
      }
    >
      {/* Navbar - semantic nav element */}
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Main content wrapper - semantic main element for SEO */}
      <main role="main">
        <Hero darkMode={darkMode} />
        <About darkMode={darkMode} />
        <MySkills darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <Contact darkMode={darkMode} />
      </main>

      {/* Footer - semantic footer element (optional, agar aapke paas footer hai) */}
      <footer className="text-center py-6 text-sm text-gray-500 dark:text-gray-400">
        <p>
          © {new Date().getFullYear()} Adil Khoso - Full Stack Developer from Village Noor Pur,
          District Naushahro Feroze, Sindh, Pakistan. Currently based in Karachi.
        </p>
      </footer>
    </div>
  )
}

export default App
