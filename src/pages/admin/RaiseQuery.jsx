import React from 'react'

/***********************Imported RaiseQueryForm from the component folder****************** */
import RaiseQueryForm from '../../components/admin/RaiseQueryForm'

const RaiseQuery = () => {
  return (
    /*********Main div*********** */
    <div >
      {/* /**********************Code for heading ***************** */ }
      <div className="relative h-20  flex items-center">
        <h2 className="absolute left-[calc(17px+13px)] text-lg font-bold">
          Raise Query
        </h2>
      </div>

      <div className="bg-white shadow-md px-[calc(32px)] py-[calc(92px)] ml-[calc(24px)] mr-[calc(24px)] mb-[calc(32px)] relative rounded-[16px] border border-[#E5E7EB]">
      {/* /***********Code for View Ticket Button***************/ }
        <button className="absolute top-[calc(24px)] right-[calc(32px)] border border-primary text-primary font-medium px-[calc(16px)] py-[calc(8px)] rounded hover:bg-blue-50 transition-all">
          View Ticket History
        </button>

        {/* /******Code for form **** */}
        <div className="mt-[calc(30px)]">
          <RaiseQueryForm/>
        </div>
      </div>

    </div>
  )
}

export default RaiseQuery
