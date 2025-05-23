import React from 'react'
import MesasageHeaderFlow from '../../components/admin/messages/MessageHeaderFlow'
import MessageCard from '../../components/admin/messages/MessageCard'
import department from '../../assets/images/department.png'
import broadcast from '../../assets/images/broadcast.png'
import message from '../../assets/images/direct_msg.png'
import all from '../../assets/images/all_sms.png'
import { Link } from 'react-router-dom'

// {/*----------- Message2 page: UI for selecting message recipients (Department, Broadcast, Direct, All) -------------*/}
const Message2 = () => {
  return (
    <>
      {/*----------- Page container with background and font styling -------------*/}
      <div className='w-full bg-gray p-6 font-[Montserrat]'>
        <div className="bg-white rounded-xl shadow-md w-full p-6">
          {/*----------- Stepper header for message flow -------------*/}
          <MesasageHeaderFlow
            Howsend="Email"
            Whomsend="All"
            howColor="bg-blue text-white border-blue"

            whomColor="bg-liteblue text-blue border-liteblue"
            whatColor="bg-white text-black border-dgrey"
            Arrow1bg="border-l-blue"
            Arrow2bg="border-l-liteblue"
            Arrow3bg="border-l-white"
          />

          {/*----------- Recipient selection prompt -------------*/}
          <div className='flex justify-center mt-8'>
            <p>Please Select Whom to Send</p>
          </div>
          {/*----------- Recipient cards (Department, Broadcast, Direct, All) -------------*/}
          <div className='flex  justify-center gap-10 mt-11'>
            <MessageCard imgs={department} title={"Department"} />
            <MessageCard imgs={broadcast} title={"Broadcast List"} />
            <MessageCard imgs={message} title={"Direct Message"} />
            <MessageCard imgs={all} title={"All"} />
          </div>
          {/*----------- Navigation buttons: Previous and Next -------------*/}
          <div className='flex justify-end-safe mt-13 gap-4 mb-8'>
            <Link to="/admin/message-1">
            <button className="text-blue border-blue border-2  px-10 py-2">Previous </button>
            </Link>
            <Link to='/admin/mess_email'>
            <button className='text-white bg-blue  px-10 py-2'>Next</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
// {/*----------- Export Message2 for use in message flow -------------*/}
export default Message2
