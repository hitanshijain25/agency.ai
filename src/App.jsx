import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CustomCursor from './components/CustomCursor'
import SecureServices from './components/SecureServices' 
import LatestWork from './components/LatestWork'
import ContactFooter from './components/ContactFooter' 

const App = () => {

  const [theme, settheme] = useState('light')

  // Dark Mode Toggle Logic
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <div className="relative bg-white dark:bg-black transition-colors duration-300 overflow-hidden">
      
      {/* Premium Cursor */}
      <CustomCursor />

      {/* Navbar */}
      <Navbar theme={theme} settheme={settheme} />

      {/* Hero Section */}
      <Hero />

      {/* Secure Services Section */}
      <SecureServices />

      {/* Latest Work Section */}
      <LatestWork />

{/* Contact and Footer */}
      <ContactFooter />
      
    </div>
  )
}

export default App