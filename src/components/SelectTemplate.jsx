import React from 'react'

const SelectTemplate = () => {
  return (
    <div className='font-family-montserrat'>
        <div className="flex flex-col p-[34px] w-full">
       <fieldset className=' border-[1.5px] border-[#C4C4C4] w-[737px] rounded-lg'>
        <legend className=''>Template</legend>
        <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px]'>
          <option value="1">Whatsapp Template</option>
          <option value="1">Email Template</option>
        </select>
       </fieldset>
        
      </div>
    </div>
  )
}
export default SelectTemplate