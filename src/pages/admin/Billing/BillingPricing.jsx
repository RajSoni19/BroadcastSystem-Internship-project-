import React from "react";
import Chaticon from "../../../assets/icons/Chat.svg";
import Infoicon from "../../../assets/icons/Infoicon.svg";
import Whatsappicon from "../../../assets/icons/Whatsappicon.svg";
import Mailicon from "../../../assets/icons/mailicon.svg";
import Tickmarkicon from "../../../assets/icons/Tickmarkicon.svg";
import Leftarrow from "../../../assets/icons/Leftarrow.svg"
import TitleWithBackButton from "../../../components/common/TitleWithBackButton";

const BillingPricing = () => {
  return (
    <>
      <div className=" py-10  w-full">
        {/*--------------------------Billing Title---------------------------*/}
        <div className="flex flex-col  justify-start text-2xl font-family-montserrat gap- font-medium ">  
  
            <div className="mobile:px-[1%] tablet:px-[1%] laptop:px-[0%]">
              <TitleWithBackButton title="Pricing" path="billing"/>

            </div>
         
          
        {/*--------------------------Main White Page Container---------------------------*/}
        <div className="laptop:px-5">
          <div className="mobile:w-screen laptop:w-full bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] rounded-lg mobile:p-8 laptop:p-5 flex mobile:flex-col mobile:justify-center  tablet:flex-col laptop:flex-row gap-6 h-[calc(100% - 26vh)] overflow-y-auto mt-6 no-scrollbar">
          
          <div className=" laptop:w-[50%] border border-bordercolor rounded  tablet:px-6 tablet:py-8 mobile:px-4 mobile:py-6 laptop:p-8 flex flex-col gap-6">

        
            {/*----------------------Container1 Header----------------------*/}
            <div className="flex gap-3 ">
              <div>
                <img src={Chaticon} className="mobile:-mt-1 tablet:mt-0"></img>
              </div>
              <div className=" font-family-montserrat font-ml text-[clamp(20px,4vw,24px)]">
                SMS/MMS
              </div>
            </div>
            {/*----------------------Container1 Content----------------------*/}
            <div>
              <ul className="flex flex-col gap-3">
                <li>
                  <div className="flex font-Montserrat  font-normal text-[clamp(16px,5vw,18px)] gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-1.5 "></img>
                    <h1>
                      The maximum number of character in one message is 160.
                    </h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat  font-normal text-[clamp(16px,5vw,18px)] gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-1.5 "></img>
                    <h1>All emoji’s consist of 4 characters.</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat  font-normal text-[clamp(16px,5vw,18px)] gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-1.5 "></img>
                    <h1>A space is also considered a character.</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat  font-normal text-[clamp(16px,5vw,18px)] gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-1.5 "></img>
                    <h1>
                      Various characters like alphanumerical, symbols and
                      emoji’s have different character allocation.
                    </h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat  font-normal text-[clamp(16px,4vw,18px)] gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-1.5 "></img>
                    <h1>
                      Once your message reaches the maximum limit, message will
                      split up in order to send.
                    </h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat text-[clamp(18px,2.61vw,22px)] font-medium laptop:font-ml text-blue gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Inbound Price: Always Free</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat text-[clamp(18px,2.61vw,22px)] font-medium laptop:font-ml  text-blue  gap-3  ">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Outbound Price: $0.0550 / Per Message</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat font-ml text-[clamp(16px,5vw,18px)]  gap-3">
                    <img src={Infoicon} className="w-4 h-4 mt-1 "></img>
                    <h1>
                      Please note these charges are per messages, not per
                      service.
                    </h1>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          {/*----------------------Container2&3----------------------*/}
          <div className=" laptop:w-[50%] flex flex-col  gap-6 ">
            <div className="w-auto h-[75%]  border rounded border-bordercolor tablet:px-6 tablet:py-8 mobile:px-4 mobile:py-6 laptop:p-8">
              {/*----------------------Container2 Header----------------------*/}
              <div className="flex gap-3">
                <div>
                  <img src={Whatsappicon} className="mobile:-mt-1 tablet:mt-0"></img>
                </div>
                <div className=" font-family-montserrat font-ml text-[clamp(20px,4vw,24px)]">
                  WhatsApp
                </div>
              </div>
              {/*----------------------Container2 content----------------------*/}
              <div>
                <ul className="flex flex-col gap-3 pt-[3.75%]">
                  <li>
                    <div className="flex font-Montserrat font-normal text-[clamp(16px,5vw,18px)] gap-3">
                      <img
                        src={Tickmarkicon}
                        className="w-4 h-3.5 mt-1.5 "
                      ></img>
                      <h1>
                        Images of size: 16megabytes
                      </h1>
                    </div>
                  </li>
                  <li>
                  <div className="flex font-Montserrat text-[clamp(18px,2.61vw,22px)] font-medium laptop:font-ml  text-blue  gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Inbound Price: Always Free</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat text-[clamp(18px,2.61vw,22px)]  font-medium laptop:font-ml text-blue text-lg gap-3 ">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Outbound Price: $0.0300 / Per WhatsApp Message</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat font-ml text-[clamp(16px,5vw,18px)] gap-3">
                    <img src={Infoicon} className="w-4 h-4 mt-1 "></img>
                    <h1>
                      Please note these charges are per messages, not per
                      service.
                    </h1>
                  </div>
                </li>
                </ul>
              </div>
            </div>
            {/*----------------------Container3----------------------*/}
            <div className="w-auto h-[80%] border rounded border-bordercolor tablet:px-6 tablet:py-8 mobile:px-4 mobile:py-6 laptop:p-8">
              {/*----------------------Container3 Header----------------------*/}
              <div className="flex gap-3">
                <div>
                  <img src={Mailicon} className="mobile:mt-0.5 tablet:mt-1.5 "></img>
                </div>
                <div className=" font-family-montserrat font-ml text-[clamp(20px,4vw,24px)]">
                  Email
                </div>
              </div>
              {/*----------------------Container3 section----------------------*/}
              <div>
                <ul className="flex flex-col gap-3 pt-[3.75%]">
                  <li>
                    <div className="flex font-Montserrat font-[400] text-lg gap-3">
                      <img
                        src={Tickmarkicon}
                        className="w-4 h-4.5 mt-.5 "
                      ></img>
                      <h1>
                        You can send very large size and multiple images in one email.
                      </h1>
                    </div>
                  </li>
                  <li>
                    <div className="flex font-Montserrat text-[clamp(16px,5vw,18px)] font-normal gap-3">
                      <img
                        src={Tickmarkicon}
                        className="w-4 h-3.5 mt-1.5 "
                      ></img>
                      <h1>
                        Email service holds the most characters.
                      </h1>
                    </div>
                  </li>
                  <li>
                  <div className="flex font-Montserrat text-[clamp(18px,2.61vw,22px)] font-medium laptop:font-ml text-blue gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Inbound Price: Always Free</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat text-[clamp(18px,2.61vw,22px)] font-medium laptop:font-ml text-blue gap-3 ">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Outbound Price: $0.0200 / Per Email</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat font-ml text-[clamp(16px,5vw,18px)] gap-3">
                    <img src={Infoicon} className="w-4 h-4 mt-1 "></img>
                    <h1>
                      Please note these charges are per messages, not per
                      service.
                    </h1>
                  </div>
                </li>
                </ul>
              </div> 
            </div>
          </div>
        </div>
        </div>
        </div>
      </div>
    </>
  );
};

export default BillingPricing;
