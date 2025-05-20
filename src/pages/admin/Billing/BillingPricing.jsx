import React from "react";
import Chaticon from "../../../assets/images/Chaticon.svg";
import Infoicon from "../../../assets/images/Infoicon.svg";
import Whatsappicon from "../../../assets/images/Whatsappicon.svg";
import Mailicon from "../../../assets/images/Mailicon.svg";
import Tickmarkicon from "../../../assets/images/Tickmarkicon.svg";
import Leftarrow from "../../../assets/images/Leftarrow.svg"
import TitleWithBackButton from "../../../components/common/TitleWithBackButton";

const BillingPricing = () => {
  return (
    <>
      <div className="p-[1.6%] w-full">
        {/*--------------------------Billing Title---------------------------*/}
        <div className="flex flex-col justify-start text-2xl font-family-montserrat font-medium ">  
          <div className="">
       
            <TitleWithBackButton title="Pricing"/>
          </div>
          
        {/*--------------------------Main White Page Container---------------------------*/}
        <div className="bg-white shadow-xl rounded-lg p-[1%] mt-[1%] w-full flex gap-3 h-[calc(100% - 26vh)] overflow-y-auto">
          
          <div className=" w-[50%] border border-[#C4C4C4] rounded h-[130%] p-[2%] flex flex-col gap-6">

            
            {/*----------------------Container1 Header----------------------*/}
            <div className="flex gap-12 ">
              <div>
                <img src={Chaticon} className=""></img>
              </div>
              <div className=" font-family-montserrat font-[600] text-2xl">
                SMS/MMS
              </div>
            </div>
            {/*----------------------Container1 Content----------------------*/}
            <div>
              <ul className="flex flex-col gap-3">
                <li>
                  <div className="flex font-Montserrat font-[400] text-lg gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-1.5 "></img>
                    <h1>
                      The maximum number of character in one message is 160.
                    </h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat font-[400] text-lg gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-1.5 "></img>
                    <h1>All emoji’s consist of 4 characters.</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat font-[400] text-lg gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-1.5 "></img>
                    <h1>A space is also considered a character.</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat font-[400] text-lg gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-1.5 "></img>
                    <h1>
                      Various characters like alphanumerical, symbols and
                      emoji’s have different character allocation.
                    </h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat font-[400] text-lg gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-1.5 "></img>
                    <h1>
                      Once your message reaches the maximum limit, message will
                      split up in order to send.
                    </h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat text-[22px] text-blue font-[600] gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Inbound Price: Always Free</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat text-[22px] text-blue text-lg gap-3 font-[600] ">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Outbound Price: $0.0550 / Per Message</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat font-[400] text-lg gap-3">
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
          <div className=" w-[50%] flex flex-col  gap-3 ">
            <div className="w-auto h-[75%] border rounded border-[#C4C4C4] p-[4%]">
              {/*----------------------Container2 Header----------------------*/}
              <div className="flex gap-3">
                <div>
                  <img src={Whatsappicon} className=""></img>
                </div>
                <div className=" font-family-montserrat font-[600] text-2xl">
                  WhatsApp
                </div>
              </div>
              {/*----------------------Container2 content----------------------*/}
              <div>
                <ul className="flex flex-col gap-3 pt-[3.75%]">
                  <li>
                    <div className="flex font-Montserrat font-[400] text-lg gap-3">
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
                  <div className="flex font-Montserrat text-[22px] text-blue font-[600] gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Inbound Price: Always Free</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat text-[22px] text-blue text-lg gap-3 font-[600] ">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Outbound Price: $0.0300 / Per WhatsApp Message</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat font-[400] text-lg gap-3">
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
            <div className="w-auto h-[80%] border rounded border-[#C4C4C4] p-[4%]">
              {/*----------------------Container3 Header----------------------*/}
              <div className="flex gap-3">
                <div>
                  <img src={Mailicon} className="mt-1.5"></img>
                </div>
                <div className=" font-family-montserrat font-[600] text-2xl">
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
                    <div className="flex font-Montserrat font-[400] text-lg gap-3">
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
                  <div className="flex font-Montserrat text-[22px] text-blue font-[600] gap-3">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Inbound Price: Always Free</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat text-[22px] text-blue text-lg gap-3 font-[600] ">
                    <img src={Tickmarkicon} className="w-4 h-3.5 mt-2 "></img>
                    <h1>Outbound Price: $0.0200 / Per Email</h1>
                  </div>
                </li>
                <li>
                  <div className="flex font-Montserrat font-[400] text-lg gap-3">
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
    </>
  );
};

export default BillingPricing;
