import React ,{useState} from 'react'
import MesasageHeaderFlow from '../../components/admin/messages/MessageHeaderFlow'
import MessageCard from '../../components/admin/messages/MessageCard'
import department from '../../assets/icons/department.svg'
import broadcast from '../../assets/icons/broadcast.svg'
import message from '../../assets/icons/direct_msg.svg'
import all from '../../assets/icons/all_sms.svg'
import { Link } from 'react-router-dom'
import MobileHeaderFlow from '../../components/admin/messages/MobileHeaderFlow'

// {/*----------- Message2 page: UI for selecting message recipients (Department, Broadcast, Direct, All) -------------*/}
const Message2 = () => {
  const [selected, setSelected] = useState("All")
  return (
    <>
      {/*----------- Page container with background and font styling -------------*/}
       <div className='w-full bg-gray py-9 font-[Montserrat]'>
        <div className="bg-white w-full shadow-md p-4.5 py-4.5 relative rounded-[16px] border border-white">
          {/*----------- Stepper header for message flow -------------*/}
          <MobileHeaderFlow activeStep={1} subtitles={["Email"]}></MobileHeaderFlow>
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
        <div className='flex justify-center mobile:mt-4 tablet:mt-9 text-[clamp(16px,2.1vw,20px)] font-normal'>
        <p>Please Select Platform</p>
      </div>
          {/*----------- Recipient cards (Department, Broadcast, Direct, All) -------------*/}
          
           <div className="mobile:grid mobile:grid-cols-2 tablet:flex tablet:items-center justify-center mobile:gap-[16px] tablet:gap-[24px] desktop:gap-[64px] mobile:mt-8 tablet:mt-16">
            <MessageCard imgs={department} title={"Department"} 
            isSelected={selected === "Department"} 
            onClick={() => setSelected("Department")} 
            
            />
            <MessageCard imgs={broadcast} title={"Broadcast List"} 
            isSelected={selected === "Broadcast List"} 
            onClick={() => setSelected("Broadcast List")} 
            
            />
            <MessageCard imgs={message} title={"Direct Message"} 
            isSelected={selected === "Direct Message"} 
            onClick={() => setSelected("Direct Message")} 
            
            />
            <MessageCard imgs={all} title={"All"} isSelected={selected === "All"} 
            onClick={() => setSelected("All")}  
            
            />
          </div>
          {/*----------- Navigation buttons: Previous and Next -------------*/}
          <div className='flex justify-end-safe  tablet:mt-18 mobile:mt-11 mb-10 gap-4   '>
            <Link to="/admin/messages">
            <button className="text-blue border-blue border-2  text-[clamp(16px,2.1vw,18px)] font-medium mobile:py-3 mobile:px-6 500:py-[13px] 500:px-10">Previous </button>
            </Link>
            <Link to='/admin/mess_email'>
            <button className='text-white bg-blue  text-[clamp(16px,2.1vw,18px)] font-bold mobile:py-3 mobile:px-6 500:py-[13px] 500:px-10'>Next</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
// {/*----------- Export Message2 for use in message flow -------------*/}
export default Message2
