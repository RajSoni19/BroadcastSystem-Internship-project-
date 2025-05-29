import React from 'react'
import HeroSeection from './HeroSection'
import AboutUs from './AboutUs'
import Technology from './Technology'
import Pricing from './Pricing'

const LandingPageComponent = () => {
  return (
    <div>
      <HeroSeection/>
      {/* <AboutUs/> */}
      <Technology/>
      <Pricing/>
      
    </div>
  )
}

export default LandingPageComponent