import React, { useEffect } from "react";
import ContactUsForm from "../../../components/admin/contact_us/ContactUsForm";
import ContactUsAddress from "../../../components/admin/contact_us/ContactUsAddress";
import Map from "../../../assets/images/Map.png";
import { Link } from "react-router-dom";
import { addressData } from "../../../data/ContactUsData";

const ContactUs = () => {
  return (
    <>
      <div className="py-11 w-full">
        {/*--------------------------Main White Page Container
        ---------------------------*/}
        <div className="bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] rounded-lg overflow-hidden mobile:w-screen laptop:w-full  no-scrollbar">
          <div className="w-full p-6 space-y-6">
            <div className="flex justify-end items-center font-Montserrat">
              <Link to="/admin/contact-us-all-inquiry"><button className="px-[24px] py-[10px] bg-tertiary text-[clamp(16px,2.5vw,18px)] font-bold rounded-[5px] text-white  cursor-pointer">
                View Inquiry
              </button></Link>
            </div>
            <div className="flex mobile:flex-col desktop:flex-row laptop:flex-col w-full justify-center items-start gap-6">
              {/*-----------------------------------Form Container-----------------------------------*/}
              <div className="w-full">
                {/*-----------------------------------Form-----------------------------------*/}
                <ContactUsForm />
              </div>

              {/*-----------------------------------Right image section-----------------------------------*/}

              <div className="relative w-full py-6 flex justify-center items-center desktop:w-80">
                <div className="absolute tablet:top-[-0.6%] laptop:top-[2%] 1500:top-[1%] laptop:right-[0%] mobile:right-[0%] w-[50%] h-[50%] bg-gradient-to-br from-[#00DCF0] to-[#3221A1] z-0 mobile:top-[1%] ]"></div>
                <div className=" w-full h-full z-10 pt-[-2%]">
                  <img
                    src={Map}
                    alt="Contact Us Map"
                    className=" object-cover w-[97%] "
                  />
                </div>
              </div>
            </div>

            {/*-----------------------------------Bottom Address section-----------------------------------*/}

            <div className="flex mobile:flex-col tablet:flex-col laptop:flex-row  items-start mt-[2%] gap-6 w-full">
              {addressData.map((address, index) => (
                <ContactUsAddress
                  key={index}
                  img={address.img}
                  title={address.title}
                  details={address.details}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
