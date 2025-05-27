import React from "react";
import Activitys from "../../../assets/images/activitys.svg";
import desktop from "../../../assets/images/desktop.svg";

const Technology = () => {
  return (
    <div className=" w-full flex items-center py-[73px] px-[120px]">
      <div className="  justify-center  ">
        <p className="font-Montserrat font-weight-ml text-blue text-4xl py-[73px] ">
          Technology
        </p>
        <div className="flex flex-col gap-[50px]">
          <p className="font-Montserrat font-weight-ml text-black text-5xl">
            With our cutting-edge AI technology, which personalizes your user
            portal and makes it easier for you to use.
          </p>
          <div className="flex flex-col gap-[24px]">
            <p className="font-Montserrat font-weight-normal text-grey-font text-2xl ">
              Programmatically enabling and integrating cloud API, which assists
              in conversationally communicating with the customer.
            </p>
            <p className="font-Montserrat font-weight-normal text-grey-font text-2xl">
              Our technology includes certified development resources and
              provides solutions to modernize the global communication system
              with high speed and reach out to broader and desired audience.
            </p>
          </div>
        </div>
      <img src={desktop} className="w-40%" />
      </div>



      <div className="flex flex-col ">
      <img src={Activitys}  className="w-60%"/>
      <p className="font-Montserrat font-weight-ml text-blue text-4xl py-[73px]">
          Customer Consultation
        </p>
        <div className="flex flex-col gap-[50px]">
            <p className="font-Montserrat font-weight-ml text-black text-5xl">
            We increase revenue and customer’s desired outcomes while reducing the customer’s efforts.
          </p>
          <div className="flex flex-col gap-[24px]">
            <p className="font-Montserrat font-weight-normal text-grey-font text-2xl">
                Empower the customers by improving the contentment by reducing their endeavors.
            </p>
          </div>
        </div>
     </div>

    </div>
  );
};

export default Technology;
