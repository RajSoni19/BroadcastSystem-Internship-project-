import React, { useEffect } from "react";
import ContactUsForm from "../../components/admin/contact_us/ContactUsForm";
import ContactUsAddress from "../../components/admin/contact_us/ContactUsAddress";
import Map from "../../assets/images/Map.png";
import LocationIcon from "../../assets/icons/location.svg";


const ContactUs = () => {


  return (
    <>
      <div className="p-[2%]">

        {/*--------------------------Main White Page Container
        ---------------------------*/}
        <div className="bg-white shadow-xl rounded-lg overflow-hidden mobile:w-screen laptop:w-full  mx-auto">
          <div className="w-full p-10">
            <div className="flex mobile:flex-col tablet:flex-col laptop:flex-row w-full border-gray-400 justify-center items-start gap-6">
              {/*-----------------------------------Form Container-----------------------------------*/}
              <div className="w-full">
                {/*-----------------------------------Form-----------------------------------*/}
                <ContactUsForm />
              </div>

              {/*-----------------------------------Right image section-----------------------------------*/}

              <div className="relative w-full py-6 flex justify-center items-center ">
                <div className="absolute tablet:top-[-0.6%] laptop:top-[2%] 1500:top-[1%] right-[-3%] w-[50%] h-[50%] bg-gradient-to-br from-[#00DCF0] to-[#3221A1] z-0"></div>
                <div className=" w-full h-full z-10 pt-[-2%]">
                  <img
                    src={Map}
                    alt="Contact Us Map"
                    className="w-full  object-cover"
                  />
                </div>
              </div>
            </div>

            {/*-----------------------------------Bottom Address section-----------------------------------*/}

            <div className="flex mobile:flex-col tablet:flex-col laptop:flex-row  items-start mt-[2%] gap-6 w-full">
              <ContactUsAddress
                img={LocationIcon}
                title="Param Consulting Services Inc. (USA) - Headquarters"
                details={`200 MIDDLESEX ESSEX TPK., SUITE 110, ISELIN, NJ. 08830
Telephone: +1 732 404 0466
FAX: +1 732 404 0422
Email: info@pcsionweb.com`}
              />
              <ContactUsAddress
                img={LocationIcon}
                title="Param Consulting Services Inc. (INDIA)"
                details={`707-710 Everest Onyx, Nr. Sterling Hospital, Opp.
INOX Multiplex, Race Course, Vadodara - 390 007
Telephone: +91-265-2466950
Email: info@pcsionweb.com`}
              />
              <ContactUsAddress
                img={LocationIcon}
                title="Param Consulting Services Inc. (Canada)"
                details={`84 REDKEY DR. , MARKHAM, ONTARIO
CANADA, L3S 4R6
Telephone:(C) : 647-833-7205
Telephone:(R) : 905-604-0647
Email: info@pcsionweb.com`}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
