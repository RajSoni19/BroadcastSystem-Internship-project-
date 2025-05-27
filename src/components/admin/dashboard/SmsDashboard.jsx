import React from 'react'
import Filterdiv from './Filterdiv'
import MessageDetails from './MessageDetails'
import Activity from './Activity'


const SmsDashboard = () => {
  return (
    <div className='font-Montserrat w-full'>
        <p className='text-[clamp(18px,2.1vw,24px)] pt-10 pb-6 '>SMS Dashboard</p>
        <Filterdiv/>
        <MessageDetails/>
        <Activity/>
    </div>
  )
}

export default SmsDashboard