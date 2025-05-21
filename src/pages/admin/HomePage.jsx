import React from "react";
import Video1 from "../../assets/images/Video1.png";
import LeftArrow from "../../assets/icons/LeftArrowGray.svg";
import RightArrow from "../../assets/icons/RightArrowGray.svg";
import HomePageCards from "../../components/admin/homepage/HomePageCards";
import HomePageQuickLinks from "../../components/admin/homepage/HomePageQuickLinks";
import HomePageFAQ from "../../components/admin/homepage/HomePageFAQ";
import HomePageHeader from "../../components/admin/homepage/HomePageHeader";
import HomePageActivityTable from "../../components/admin/homepage/HomePageActivityTable";
import HomePageContactsTable from "../../components/admin/homepage/HomePageContactsTable";

const HomePage = () => {
  const data = [
    {
      id: 1,
      image: Video1,
      title: "Tutorial 1",
      description: "jkhdsfkjhaskdhfaskdhhf",
    },
    {
      id: 2,
      image: Video1,
      title: "Tutorial 1",
      description: "jkhdsfkjhaskdhfaskdhhf",
    },
    {
      id: 3,
      image: Video1,
      title: "Tutorial 1",
      description: "jkhdsfkjhaskdhfaskdhhf",
    },
    {
      id: 4,
      image: Video1,
      title: "Tutorial 1",
      description: "jkhdsfkjhaskdhfaskdhhf",
    },
    {
      id: 5,
      image: Video1,
      title: "Tutorial 1",
      description: "jkhdsfkjhaskdhfaskdhhf",
    },
  ];

  const quickLinks = [
    { id: 1, title: "All" },
    { id: 2, title: "Broadcast Lists" },
    { id: 3, title: "Departmanet" },
    { id: 4, title: "Direct Message" },
  ];

  return (
    <>
      {/*------------------------------------------------Main Cotainer---------------------------------------*/}
      <div className=" w-full h-full py-[5%] mb-[5%] justify-center ">
        {/*--------------------------------------------------Container 1---------------------------------------*/}
        <div className=" w-full h-[40%] rounded flex py-2">
          <div className="bg-gradient-to-r from-[#464274] to-[#8377AF] w-full rounded-[10px] flex justify-between items-baseline">
            <HomePageHeader />
          </div>
        </div>
        {/*---------------------------------------------Container 2---------------------------------------*/}
        <div className=" w-full  h-[57%] flex gap-normal py-3">
          <div className="bg-white  w-[70%] rounded-[10px] flex flex-col">
            <div className="font-Montserrat text-xl font-ml py-6 px-4">
              Recent Activities
            </div>
            <HomePageActivityTable />
          </div>
          <div className="bg-white w-[30%] rounded-[10px] flex- flex-col">
            <div className="font-Montserrat text-xl font-ml py-6 px-4">
              Contact
            </div>
            <HomePageContactsTable />
          </div>
        </div>
        {/*---------------------------------------------------Container 3---------------------------------------*/}
        <div className=" grid grid-cols-2 gap-x-normal w-full h-[52%] py-[8px]">
          {/*-------------------------------------------------------Quick Links Column---------------------------------------*/}
          <div className="bg-white rounded-[10px] ">
            <div className="text-xl font-ml font-Montserrat py-6 px-4">
              Quick Links
            </div>
            <div className="grid grid-cols-4 px-2 divide-x divide-bordercolor">
              {quickLinks?.map((links, index) => (
                <HomePageQuickLinks key={links.id} title={links.title} />
              ))}
            </div>
          </div>
          {/*---------------------------------------------------FAQ---------------------------------------*/}

          <div className=" bg-white rounded-[10px]">
            <div className="flex justify-between py-6 px-4 ">
              <div className="text-xl font-ml font-Montserrat">FAQ</div>
              <div className="text-base font-medium font-Montserrat  text-tertiary underline">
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
              <div className="mb-8 font-Montserrat font-medium text-lg px-4">
                Tutorials
              </div>
              <div className="flex gap-5">
                <img src={LeftArrow} className="w-4 h-4" />
                <img src={RightArrow} className="w-4 h-4" />
              </div>
            </div>
            <div className="w-full gap-2 flex justify-center">
              <div className="flex gap-6">
                {data?.map((card, index) => (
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
