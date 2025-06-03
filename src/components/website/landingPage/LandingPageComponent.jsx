import React from 'react'
import HeroSeection from './HeroSection'
import AboutUs from './AboutUs'
import Technology from './Technology'
import GettingStarted from './GettingStarted'
import Faq from './Faq'
import Pricing from './Pricing'
import Testimonials from './Testimonials'
import OurPlatfrom from './OurPlatform'

const LandingPageComponent = () => {
  return (
    <div>
      <HeroSeection/>
      <AboutUs />
      <OurPlatfrom />
      <Technology/>
      <AboutUs />
      <GettingStarted />
      <Faq/>
      <Pricing />
      <Testimonials/>
      
    </div>
  )
}

export default LandingPageComponent