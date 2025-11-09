import React from 'react'
import './Banner.css'

const Banner = () => {
  const resumeLink = '/resume.pdf' 

  const handleViewResume = () => {
    // open in new tab if available, otherwise download fallback
    const newTab = window.open(resumeLink, '_blank')
    if (!newTab || newTab.closed || typeof newTab.closed === 'undefined') {
      const link = document.createElement('a')
      link.href = resumeLink
      link.download = 'resume.pdf'
      link.click()
    }
  }

  return (
    <header className="banner">

  <video autoPlay loop muted playsInline className="banner-video">
    <source src="/HariBro.mp4" type="video/mp4" />
  </video>

      <div className="banner-contents">
        <h1 className="banner-title">Hi, I'm Hari Prasad</h1>
        <p className="banner-desc">
     Code,MERN,DSA,OOP ,chaos that’s the stack. I build apps that actually work (most of the time). Currently working on ML and cloud because sleep is funnked up anyway .
        </p>
        <button className="banner-btn" onClick={handleViewResume}>
          View 
        </button>
      </div>
    </header>
  )
}

export default Banner
