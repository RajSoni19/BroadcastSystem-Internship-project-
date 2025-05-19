import React from 'react'

// Import Raise Query Form from Components
import RaiseQueryForm from '../../components/admin/RaiseQueryForm'

const RaiseQuery = () => {
  return (
    <div className='w-full'>
      {/*-----------Code for Heading-------------*/}
      <div className="relative h-20 flex items-center">
        <h2 className="absolute left-[calc(17px+13px)] text-lg font-bold">
          Raise Query
        </h2>
      </div>

      <div className="bg-white shadow-md px-[5%] py-[6%] ml-[2%] mr-[2%] mb-[2%] relative rounded-[16px] border border-[#E5E7EB]">
        {/*-----------Code for View Ticket Button-------------*/}
        <button className="absolute top-[24px] right-[3%] border border-primary text-primary font-medium px-4 py-2 rounded hover:bg-blue-50 transition-all">
          View Ticket History
        </button>

        {/*-----------Code for Form-------------*/}
        <div className="mt-[2%]">
          <RaiseQueryForm />
        </div>
      </div>
    </div>
  )
}

// Export the RaiseQuery component as default
export default RaiseQuery
