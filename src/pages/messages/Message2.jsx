import React from 'react'
import MesasageHeaderFlow from '../../components/admin/messages/MessageHeaderFlow'
import MessageCard from '../../components/admin/messages/MessageCard'
import department from '../../assets/images/department.png'
import broadcast from '../../assets/images/broadcast.png'
import message from '../../assets/images/direct_msg.png'
import all from '../../assets/images/all_sms.png'

// {/*----------- Message2 page: UI for selecting message recipients (Department, Broadcast, Direct, All) -------------*/}
const Message2 = () => {
  return (
    <>
    {/*----------- Page container with background and font styling -------------*/}
    <div className='w-full bg-gray p-6 font-[Montserrat]'>
      <div className="bg-white rounded-xl shadow-md w-full p-6">
        {/*----------- Stepper header for message flow -------------*/}
        <MesasageHeaderFlow/>

      {/*----------- Recipient selection prompt -------------*/}
      <div className='flex justify-center mt-8'>
        <p>Please Select Whom to Send</p>
      </div>
      {/*----------- Recipient cards (Department, Broadcast, Direct, All) -------------*/}
      <div className='flex  justify-center gap-10 mt-11'>
        <MessageCard  imgs={department} title={"Department"} />
        <MessageCard imgs={broadcast} title={"Broadcast List"}  />
        <MessageCard imgs={message} title={"Direct Message"} />
        <MessageCard imgs={all} title={"All"} />
      </div>
      {/*----------- Navigation buttons: Previous and Next -------------*/}
      <div className='flex justify-end-safe mt-13 gap-4 mb-8'>  
        <button className="text-blue border-blue border-2  px-10 py-2">Previous </button> 
        <button className='text-white bg-blue  px-10 py-2'>Next</button>
      </div>
      </div>
    </div>
    </> 
  )
}
// {/*----------- Export Message2 for use in message flow -------------*/}
export default Message2
