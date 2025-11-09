import React, { useEffect, useState } from 'react'
import './IntroVideo.css'

const IntroVideo = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      onFinish() // callback to hide video
    }, 5000) // duration (in ms)

    return () => clearTimeout(timer)
  }, [onFinish])

  return (
    isVisible && (
      <div className="intro-container">
        <video autoPlay muted playsInline className="intro-video">
          <source src="/intro.mp4" type="video/mp4" />
        </video>
      </div>
    )
  )
}

export default IntroVideo
