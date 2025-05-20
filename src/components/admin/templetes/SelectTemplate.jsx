import React from 'react'
// -------------------------------------------------------------------Select Template------------------------------------------------------------
const SelectTemplate = () => {
  return (
    <div className='font-Montserrat py-[32px]'>
        <div className=" w-full">
       <fieldset className=' border-[1.5px] border-[#C4C4C4] w-[737px] h-[50px] px-3 rounded-lg text-[13px]'>
        <legend className=''>Template</legend>
        <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px] flex justify-center text-[16px]'>
          {/* ----------------------------------------------------Add Options--------------------------------------------------------------------------- */}
          <option value="Whatsapp Template" className='w-3' >Whatsapp Template</option>
          <option value="1" className='w-3'>Email Template</option>
        </select>
       </fieldset>
        
      </div>
    </div>
  )
}
export default SelectTemplate


