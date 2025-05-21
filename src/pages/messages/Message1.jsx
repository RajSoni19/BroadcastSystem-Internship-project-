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
    <div className='w-full bg-gray p-6 font-[Montserrat]'>
      <div className="bg-white rounded-xl shadow-md w-full p-6">
        {/*----------- Stepper header for message flow -------------*/}
        <MesasageHeaderFlow/>

      {/*----------- Platform selection prompt -------------*/}
      <div className='flex justify-center mt-8'>
        <p>Please Select Platform</p>
      </div>
      {/*----------- Platform cards (SMS, EMAIL, WHATSAPP) -------------*/}
      <div className='flex  justify-center gap-10 mt-11'>
        <MessageCard  imgs={sms} title={"SMS"} />
        <MessageCard imgs={email} title={"EMAIL"}  />
        <MessageCard imgs={whatsapp} title={"WHATSAPP"} />
      </div>
      {/*----------- Next button aligned to the end -------------*/}
      <div className='flex justify-end-safe mt-13 mb-8'> 
        <Link to="/admin/message-2">  
        <button className='text-white bg-blue  px-10 py-2'>Next</button>
        </Link>
      </div>
      </div>
    </div>
    </> 
  )
}

// {/*----------- Export Message1 for use in message flow -------------*/}
export default Message1
