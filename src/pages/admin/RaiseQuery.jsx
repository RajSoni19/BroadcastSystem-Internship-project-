import React from 'react'

 {/* ---------------------------------------------------------------- Import Raise Query From from Components---------------------------------------------------------------- */}
import RaiseQueryForm from '../../components/admin/RaiseQueryForm'

const RaiseQuery = () => {
  return (


     /* ------------------------------------------------------ Main Div---------------------------------------------------------------- */
 
    <div >
       {/* ------------------------------Code for Heading---------------------------------- */}      
       <div className="relative h-20  flex items-center">
        <h2 className="absolute left-[calc(17px+13px)] text-lg font-bold">
          Raise Query
        </h2>
      </div>

      <div className="bg-white shadow-md px-[5%] py-[6%] ml-[2%] mr-[2%] mb-[2%] relative rounded-[16px] border border-[#E5E7EB]">
      {/* ------------------------ Code for View Ticker Button--------------------------------------- */}
        <button className="absolute top-[24px] right-[3%] border border-primary text-primary font-medium px-4 py-2 rounded hover:bg-blue-50 transition-all">
          View Ticket History
        </button>

        {/* ------------------------------------ Code for Form --------------------------------------------- */}
        <div className="mt-[2%]">
          <RaiseQueryForm/>
        </div>
      </div>

    </div>
  )
}

export default RaiseQuery
