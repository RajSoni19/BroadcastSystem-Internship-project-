import React from 'react'
import Filterdiv from './Filterdiv'
import MessageDetails from './MessageDetails'
import Activity from './Activity'


const SmsDashboard = () => {
  return (
    <div className='font-Montserrat w-full'>
        <p className='text-[clamp(18px,2.1vw,24px)] font-medium pt-10 pb-6 mobile:px-4 laptop:px-0 tablet:px-8 '>SMS Dashboard</p>
        <div className='px-0'>
          <Filterdiv/>
        <MessageDetails/>
        <Activity/>
        </div>
    </div>
  )
}

export default SmsDashboard