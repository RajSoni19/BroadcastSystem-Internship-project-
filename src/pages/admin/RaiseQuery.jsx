import React from 'react'
import RaiseQueryForm from '../../components/admin/RaiseQueryForm'

const RaiseQuery = () => {
  return (
    <div >

      <div className="relative h-20  flex items-center">
        <h2 className="absolute left-[calc(17px+13px)] text-lg font-bold">
          Raise Query
        </h2>
      </div>

      <div className="bg-white shadow-md px-[calc(32px)] py-[calc(32px)] ml-[calc(24px)] mr-[calc(24px)] mb-[calc(32px)] relative rounded-[16px] border border-[#E5E7EB]">
        <button className="absolute top-[calc(24px)] right-[calc(32px)] border border-primary text-primary font-medium px-[calc(16px)] py-[calc(8px)] rounded hover:bg-blue-50 transition-all">
          View Ticket History
        </button>
        <div className="mt-[calc(32px)]">
          <RaiseQueryForm/>
        </div>
      </div>

    </div>
  )
}

export default RaiseQuery
