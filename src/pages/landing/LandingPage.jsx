import React from 'react'
import LandingPageComponent from '../../components/website/landingPage/LandingPageComponent'
import Header from '../../components/website/Header'
import Footer from '../../components/website/Footer'

const LandingPage = () => {
  return (
    <div>
      <Header/>
      <LandingPageComponent/>
      <Footer/>
    </div>
  )
}

export default LandingPage