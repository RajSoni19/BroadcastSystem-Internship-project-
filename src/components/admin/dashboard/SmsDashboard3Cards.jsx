import React from 'react'
import Filterdiv from './Filterdiv'
import MessageDetailsCard from './MessageDetailsCard'
import Laptopicon from './../../../assets/icons/Laptopicon.svg'
import Activity from './Activity'

const SmsDashboard3Cards = () => {
  return (
    <div className='font-Montserrat w-full'>
        <p className='text-[clamp(18px,2.1vw,24px)] pt-10 pb-6 '>SMS Dashboard</p>
        <Filterdiv/>
        <div className=' pt-10 w-full overflow-hidden overflow-x-scroll '>
            <div className='flex w-full  gap-4'>
        <MessageDetailsCard linkto='#' />
        <MessageDetailsCard title='Message Sent' value={40} bgcolor={'bg-gradient-to-br from-[#CF74ED] to-[#841DAC]'} linkto='/admin/sms_sent' />
        <MessageDetailsCard title='Message Failed' value={16} bgcolor={'bg-gradient-to-br from-[#DE5753] to-[#960001]'} linkto='/admin/sms_failed' />
        <img src={Laptopicon} alt="Laptop Icon" />
        </div>
        </div>
        <Activity/>
    </div>
  )
}

export default SmsDashboard3Cards