import React from 'react'
const Buttons = ({content}) => {
  return (
    <>
      <button className="border border-tertiary text-tertiary rounded px-4 py-2 text-center text-[clamp(16px,2.1vw,18px)] font-medium font-Montserrat w-full ">
        {content}
      </button>
    </>
    
  )
}

export default Buttons;
