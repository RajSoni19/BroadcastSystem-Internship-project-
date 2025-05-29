import React from 'react'
import PricingCard from './PricingCard'
import messlogo from "../../../assets/images/messlogo.svg";
import email from "../../../assets/icons/email.svg";
import whatsapp from "../../../assets/icons/whatsapp.svg";


const Pricing = () => {
    const pricingcardArray = [
      {
        channel: "WhatsApp",
        icon: whatsapp,
        outbound_price: "$0.0300 / Per WhatsApp Message",
        unique_features: ["Images of size 16 megabytes"],
      },
      {
        channel: "Email",
        icon: email,
        outbound_price: "$0.0200 / Per Email",
        unique_features: [
          "You can send very large size and multiple images in one email",
          "Email service holds the most characters",
        ],
      },
      {
        channel: "SMS / MMS",
        icon: messlogo,
        outbound_price: "$0.0550 / Per Message",
        unique_features: [
          "Maximum number of characters in one message is 160",
          "All emojis consist of 4 characters",
          "A space is also considered a character",
          "Various characters like alphanumerical, symbols, and emojis may have different character allocations",
          "Once message reaches the maximum limit, it will split into more messages",
        ],
      },
    ];
  return (
    <div className='w-full flex justify-center bg-[url(src/assets/images/pricingbg.svg)] bg-cover bg-no-repeat py-[50px]'>
      <div className='w-[calc(100%-240px)]'>
        
        <div className='border-t-[5px] w-[100px] border-blue'></div>
        <div className='flex flex-col gap-[40px]'>
        <p className=' text-blue font-Montserrat text-5xl font-bold leading-[70px]'>Pricing</p>
        
                  <div className='grid grid-cols-3 gap-[20px]'>
                      {pricingcardArray?.map((card, i) => {
                          return (
                              <PricingCard
                                  cardName={card?.channel}
                                  cardlogo={card?.icon}
                                  price={card?.outbound_price}
                                  unique_feature={card?.unique_features}
                              />
                          )
                      })}
        </div>
            </div>
      </div>
    </div>
  )
}

export default Pricing
