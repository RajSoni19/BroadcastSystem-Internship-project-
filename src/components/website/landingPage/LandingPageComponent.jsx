import React from "react";
import HeroSeection from "./HeroSection";
import AboutUs from "./AboutUs";
import Technology from "./Technology";
import GettingStarted from "./GettingStarted";
import Faq from "./Faq";
import Pricing from "./Pricing";
import Testimonials from "./Testimonials";
import OurPlatfrom from "./OurPlatform";
import HavingAnyProblem from "./HavingAnyProblem";

const LandingPageComponent = () => {
  return (
    <div className="w-full flex flex-col items-center">
      {/* <div className="laptop:w-[calc(100%-240px)] tablet:w-[calc(100%-64px)] 320:w-[calc(100%-32px)]"> */}
      <div className="">

        <HeroSeection />
        <AboutUs />
        <OurPlatfrom />
        <Technology />
        <GettingStarted />
        <Faq />
        <Pricing />
        <Testimonials />
      </div>
      </div>
      // </div>
  );
};

export default LandingPageComponent;
