{/*---------Imports---------*/}
import React, { useState } from 'react'
import MesasageHeaderFlow from '../../components/admin/messages/MessageHeaderFlow'
import MessageCard from '../../components/admin/messages/MessageCard'
import sms from '../../assets/icons/smsFlow.svg'
import email from '../../assets/icons/EmailFlow.svg'
import whatsapp from '../../assets/icons/WhatsappFlow.svg'
import { Link } from 'react-router-dom';
import MobileHeaderFlow from '../../components/admin/messages/MobileHeaderFlow'

{/*---------Message1 component: Platform selection page---------*/}
const Message1 = () => {
  {/*---------State management for selected platform---------*/}
  const [selected, setSelected] = useState("Email") 

  return (
    <div className='w-full bg-gray px-5 py-9 font-[Montserrat]'>
      {/*---------Main container with white background---------*/}
      <div className="bg-white w-full shadow-md p-4.5 relative rounded-[16px] border border-white">
         {/*---------Mobile header progress stepper---------*/}
         <MobileHeaderFlow activeStep={0}/>

         {/*---------Desktop header progress stepper---------*/}
         <MesasageHeaderFlow howColor='bg-liteblue text-blue border-arrowborder' />
        
        {/*---------Page heading---------*/}
        <div className='flex justify-center mobile:mt-4 tablet:mt-9 font-normal text-[clamp(16px,2.1vw,20px)]'>
          <p>Please Select Platform</p>
        </div>

        

        {/*---------Platform selection cards container---------*/}
        <div className="mobile:grid mobile:grid-cols-2 tablet:flex justify-center mobile:gap-[16px] tablet:gap-[24px] desktop:gap-[64px] mobile:mt-8 tablet:mt-16">
          {/*---------SMS platform card---------*/}
          <MessageCard 
            imgs={sms} 
            title="SMS" 
            isSelected={selected === "SMS"} 
            onClick={() => setSelected("SMS")} 
          />
          {/*---------Email platform card---------*/}
          <MessageCard 
            imgs={email} 
            title="Email" 
            isSelected={selected === "Email"} 
            onClick={() => setSelected("Email")} 
          />
          {/*---------WhatsApp platform card---------*/}
          <MessageCard 
            imgs={whatsapp} 
            title="WhatsApp" 
            isSelected={selected === "WhatsApp"} 
            onClick={() => setSelected("WhatsApp")} 
          />
        </div>

        {/*---------Navigation button container---------*/}
        <div className='flex justify-end-safe tablet:mt-18 mobile:mt-11 mb-10'>
          <Link to="/admin/message-2">
            <button className='text-white text-lg font-bold bg-blue w-[125px] h-[50px] '>Next</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Message1
