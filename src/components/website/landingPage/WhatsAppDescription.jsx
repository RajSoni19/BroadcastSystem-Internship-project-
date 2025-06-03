import React from 'react'
import supportIcon from "../../../assets/icons/support.svg";
import encryptedIcon from "../../../assets/icons/encrypted.svg";
import fastIcon from "../../../assets/icons/fast.svg";

const WhatsAppDescription = () => {
    return (
      <>
        <div className="flex flex-col gap-[40px]">
          <p className="text-blue text-4xl font-Montserrat font-bold">
            WhatsApp
          </p>
          <div className="flex flex-col gap-[40px]">
            <div className="flex flex-col gap-[10px]">
              <p className="text-black text-3xl font-Montserrat font-ml">
                Connect to your customers directly via WhatsApp!
              </p>
              <p className="font-Montserrat font-normal text-2xl text-black">
                Uchatglobal’s WhatsApp solution makes it easier for you to
                broadcast text via WhatsApp. Reach clients on WhatsApp with
                unparalleled connectivity and scalability. Utilize the WhatsApp
                Business Platform to create any customized client engagement
                solution with the WhatsApp solution from chat global.
              </p>
            </div>
            <div className="flex flex-col gap-[10px]">
              <p className="text-black text-3xl font-Montserrat font-ml">
                Sending approved templates
              </p>
              <p className="font-Montserrat font-normal text-2xl text-black">
                Users must first get their messages approved before sending
                WhatsApp messages through Uchatglobal. Only approved message
                templates can be sent by users. By ensuring that messages sent
                through Uchatglobal are pertinent and helpful for the
                recipients, this feature helps to prevent spam. The approval
                procedure also contributes to maintaining the caliber of
                messages sent via the platform.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6 mt-4">
            <div className="flex gap-4 flex-col">
              <img
                src={supportIcon}
                className="w-[75px] h-[60px]"
                alt="Support"
              />
              <p className="font-Montserrat text-2xl font-medium">
                Email support 24/7
              </p>
              <p>Contact us anytime via email for any queries.</p>
            </div>
            <div className="flex gap-4 flex-col">
              <img
                src={encryptedIcon}
                className="w-[75px] h-[60px]"
                alt="Encrypted"
              />
              <p className="font-Montserrat text-2xl font-medium">
                Encrypted Texts
              </p>
              <p>Our platform uses SSL and TLS encryption of the texts sent.</p>
            </div>
            <div className="flex gap-4 flex-col">
              <img
                src={fastIcon}
                className="w-[75px] h-[60px]"
                alt="Fast Delivery"
              />
              <p className="font-Montserrat text-2xl font-medium">
                Fast Delivery
              </p>
              <p>Messages are sent in a speedy and timely manner.</p>
            </div>
          </div>
        </div>
      </>
    );
}

export default WhatsAppDescription
