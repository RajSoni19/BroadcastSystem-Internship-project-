import React from "react";
import Video1 from "../.../../../assets/images/Video1.png";
import HomePageCards from "../../components/admin/homepage/HomePageCards";

const HomePage = () => {
  return (
    <>
      <div className="flex justify-center p-[2%] w-full h-full mb-5">
        <div className="bg-amber-200 w-full h-full mb-5 ">
          <div className="bg-white w-full h-[40%] rounded flex py-2">
            <div className="bg-green-200 w-full"></div>
          </div>
          <div className="bg-white w-full h-[50%] rounded flex py-2">
            <div className="bg-red-200 w-[65%]"></div>
            <div className="bg-red-300 w-[35%]"></div>
          </div>
          <div className="bg-white w-full h-[50%] rounded flex py-2">
            <div className="bg-blue-200 w-[50%]">
              <div>Quick Links</div>
              <div>
                <div className="flex flex-col">
                  <div>All</div>
                  <div className="flex flex-col gap-5 items-start">
                    <button>Email</button>
                    <button>Email</button>
                    <button>Email</button>
                  </div>
                </div>


              </div>
            </div>
            <div className="bg-blue-300 w-[50%]"></div>
          </div>
          <div className="bg-white w-full h-[50%] rounded flex py-2">
            <div className="bg-white font-ml w-full flex flex-col p-4 py-5 ">
              <div className="mb-5 font-Montserrat font-medium text-lg px-4">Tutorials</div>
              <div className="w-full gap-2 flex justify-center">
                <ul className="gap-6 flex">
                  <li className="w-65 h-85 bg-white rounded-2xl">
                    <HomePageCards
                      imageSrc={Video1}
                      title="Tutorial 1"
                      description="Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur."
                    />
                  </li>
                  <li className="w-65 h-75 bg-white rounded-2xl">
                    <HomePageCards
                      imageSrc={Video1}
                      title="Tutorial 1"
                      description="Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur."
                    />
                  </li>
                  <li className="w-65 h-75 bg-white rounded-2xl">
                    <HomePageCards
                      imageSrc={Video1}
                      title="Tutorial 1"
                      description="Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur."
                    />
                  </li>
                  <li className="w-65 h-75 bg-white rounded-2xl">
                    <HomePageCards
                      imageSrc={Video1}
                      title="Tutorial 1"
                      description="Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur."
                    />
                  </li>
                  <li className="w-65 h-75 bg-white rounded-2xl">
                    <HomePageCards
                      imageSrc={Video1}
                      title="Tutorial 1"
                      description="Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur."
                    />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
