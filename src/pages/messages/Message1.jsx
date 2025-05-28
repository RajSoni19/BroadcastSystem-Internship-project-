import React from 'react'
import MesasageHeaderFlow from '../../components/admin/messages/MessageHeaderFlow'
import MessageCard from '../../components/admin/messages/MessageCard'
import sms from '../../assets/images/sms.png'
import email from '../../assets/images/email.png'
import whatsapp from '../../assets/images/whatsapp.png'
import { Link } from 'react-router-dom';

// {/*----------- Message1 page: Platform selection UI for sending messages (SMS, Email, WhatsApp) -------------*/}
const Message1 = () => {
  return (
    <>
    {/*----------- Page container with background and font styling -------------*/}
    <div className='w-full bg-gray py-9 font-[Montserrat]'>
       <div className="bg-white w-full shadow-md   p-4.5  relative rounded-[16px] border border-white">
        {/*----------- Stepper header for message flow -------------*/}
        <MesasageHeaderFlow/>

      {/*----------- Platform selection prompt -------------*/}
      <div className='flex justify-center mt-9 text-xl font-normal text-[clamp(16px,2.1vw,20px)]'>
        <p>Please Select Platform</p>
      </div>
      {/*----------- Platform cards (SMS, EMAIL, WHATSAPP) -------------*/}
     
      <div className="mobile:grid mobile:grid-cols-2  tablet:flex  justify-center mobile:gap-[16px] tablet:gap-[24px] desktop:gap-[64px] mt-12">
     
        <MessageCard  imgs={sms} title={"SMS"} />
        <MessageCard imgs={email} title={"Email"} border='border-2 border-blue'  />
 
    <MessageCard imgs={whatsapp} title={"WhatsApp"}  />
  
  </div>
      
      {/*----------- Next button aligned to the end -------------*/}
      <div className='flex justify-end-safe mt-18 mb-10'> 
        <Link to="/admin/message-2">  
        <button className='text-white text-lg font-bold bg-blue w-[125px] h-[50px] '>Next</button>
        </Link>
      </div>
      </div>
    </div>
    </> 
  )
}

// {/*----------- Export Message1 for use in message flow -------------*/}
export default Message1
