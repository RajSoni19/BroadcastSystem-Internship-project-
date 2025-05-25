//---------------------------------------ALL IMPORTS---------------------------------------------
import { useEffect, useState } from "react";
import gsap from "gsap";
import Video1 from "../../assets/images/Video1.png";
import LeftArrow from "../../assets/icons/LeftArrowGray.svg";
import RightArrow from "../../assets/icons/RightArrowGray.svg";
import HomePageCards from "../../components/admin/homepage/HomePageCards";
import HomePageQuickLinks from "../../components/admin/homepage/HomePageQuickLinks";
import HomePageFAQ from "../../components/admin/homepage/HomePageFAQ";
import HomePageHeader from "../../components/admin/homepage/HomePageHeader";
import HomePageActivityTable from "../../components/admin/homepage/HomePageActivityTable";
import HomePageContactsTable from "../../components/admin/homepage/HomePageContactsTable";
import { Cardsdata } from "../../data/HomeDashboardData";
import { quickLinks } from "../../data/HomeDashboardData";

const HomePage = () => {
  const [index, setIndex] = useState(0);
  const [carouselTransform, setCarouselTransform] = useState(0);
  const cardsPerPage = 5;

  useEffect(() => {
    const cardWidth = 260; 
    const newTransform = -index * cardWidth;
    setCarouselTransform(newTransform);

    gsap.to(".cards-carousel", {
      x: newTransform,
      duration: 0.7,
      ease: "power2.out",
    });
  }, [index]); 

  const slide = (direction) => {
    let newIndex = index + direction;
    const maxIndex = Cardsdata.length - cardsPerPage; 

    if (newIndex < 0) newIndex = 0;
    if (newIndex > maxIndex) newIndex = maxIndex;

    setIndex(newIndex);
  };

  return (
    <>
      {/*------------------------------------------------Main Cotainer---------------------------------------*/}
      <div className=" mobile:w-screen laptop:w-full h-full tablet:py-[8%] laptop:py-[8%] mb-[5%] ">
        {/*--------------------------------------------------Container 1---------------------------------------*/}
        <div className=" w-full flex py-2">
          <div className="bg-gradient-to-r from-[#464274] to-[#8377AF] w-full laptop:rounded-[10px] flex justify-between items-baseline">
            <HomePageHeader />
          </div>
        </div>
        {/*---------------------------------------------Container 2---------------------------------------*/}
        <div className=" w-full flex mobile:flex-col tablet:flex-col gap-normal py-3 laptop:flex-row">
          <div className="bg-white tablet:w-[full] laptop:w-[70%] laptop:rounded-[10px] flex flex-col">
            <div className="font-Montserrat text-[clamp(18px,2.34vw,20px)] font-ml py-6 px-4">
              Recent Activities
            </div>
            <HomePageActivityTable />
          </div>
          <div className="bg-white tablet:w-[full] laptop:w-[30%] laptop:rounded-[10px] flex flex-col">
            <div className="font-Montserrat text-[clamp(18px,2.34vw,20px)] font-ml py-6 px-4">
              Contact
            </div>
            <HomePageContactsTable />
          </div>
        </div>
        {/*---------------------------------------------------Container 3---------------------------------------*/}
        <div className=" grid lgscreen:grid-cols-2 1500:grid-cols-1 1690:grid-cols-2  tablet:grid-cols-1 gap-x-normal w-full gap-6 py-[8px]">
          {/*-------------------------------------------------------Quick Links Column---------------------------------------*/}
          <div className="bg-white laptop:rounded-[10px] ">
            <div className="text-[clamp(16px,2.34vw,20px)] font-ml font-Montserrat py-6 px-4">
              Quick Links
            </div>
            <div
              className="grid mobile:grid-cols-2 tablet:grid-cols-4 
            laptop:grid-cols-4 px-2 divide-x divide-bordercolor"
            >
              {quickLinks?.map((links, index) => (
                <HomePageQuickLinks key={links.id} title={links.title} />
              ))}
            </div>
          </div>
          {/*---------------------------------------------------FAQ---------------------------------------*/}

          <div className=" bg-white laptop:rounded-[10px]">
            <div className="flex justify-between py-6 px-4 ">
              <div className="text-[clamp(16px,2.34vw,20px)] font-ml font-Montserrat">
                FAQ
              </div>
              <div className="text-base font-medium font-Montserrat text-tertiary underline">
                See More
              </div>
            </div>
            <div>
              <HomePageFAQ />
            </div>
          </div>
        </div>
        {/*-------------------------------------------------------Container 4 Section----------------------------------------*/}
        <div className=" w-full flex py-3">
          <div className="bg-white font-ml w-full rounded-[10px] flex flex-col p-4 py-5 ">
            <div className="flex justify-between">
              <div className="mb-8 font-Montserrat font-ml text-[clamp(16px,2.34vw,20px)] ">
                Tutorials
              </div>
              <div className="flex gap-5">
                <div className="flex gap-5">
                  <img
                    src={LeftArrow}
                    className="w-4 h-4 cursor-pointer"
                    onClick={() => slide(-1)}
                  />
                  <img
                    src={LeftArrow}
                    className="w-4 h-4 cursor-pointer rotate-180"
                    onClick={() => slide(1)}
                  />
                </div>
              </div>
            </div>
            <div className="w-full px-6 overflow-hidden">
              <div
                className="flex gap-6 cards-carousel" 
                style={{ transform: `translateX(${carouselTransform}px)` }}
              >
                {Cardsdata?.map((card) => (
                  <HomePageCards
                    key={card.id}
                    imageSrc={card.image}
                    title={card.title}
                    description={card.description}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;