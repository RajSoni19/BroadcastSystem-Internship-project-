import React from 'react'
import HeroSeection from './HeroSection'
import AboutUs from './AboutUs'
import Technology from './Technology'
import GettingStarted from './GettingStarted'
import Faq from './Faq'

const LandingPageComponent = () => {
  return (
    <div>
      <HeroSeection/>
      {/* <AboutUs/> */}
      <Technology/>
      <AboutUs />
      <GettingStarted />
      <Faq/>
    </div>
  )
}

export default LandingPageComponent