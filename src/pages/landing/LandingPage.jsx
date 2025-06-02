import React from 'react'
import LandingPageComponent from '../../components/website/landingPage/LandingPageComponent'
import Header from '../../components/website/Header'
import Footer from '../../components/Footer'
import HavingAnyProblem from '../../components/website/landingPage/HavingAnyProblem'



const LandingPage = () => {
  return (
    <>
      <Header/>
      <LandingPageComponent />
      <HavingAnyProblem/>
      <Footer/>
      
    </>
  )
}

export default LandingPage