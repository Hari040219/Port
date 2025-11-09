import React, { useState } from 'react'
import Home from './pages/Home'
import IntroVideo from './components/IntroVideo'

function App() {
  const [showIntro, setShowIntro] = useState(true)

  return (
    <>
      {showIntro ? (
        <IntroVideo onFinish={() => setShowIntro(false)} />
      ) : (
        <Home />
      )}
    </>
  )
}

export default App
