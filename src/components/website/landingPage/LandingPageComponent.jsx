import React from 'react'
import HeroSeection from './HeroSection'
import AboutUs from './AboutUs'
import Technology from './Technology'
import GettingStarted from './GettingStarted'

const LandingPageComponent = () => {
  return (
    <div>
      <HeroSeection/>
      {/* <AboutUs/> */}
      <Technology/>
      <AboutUs />
      <GettingStarted/>
    </div>
  )
}

export default LandingPageComponent