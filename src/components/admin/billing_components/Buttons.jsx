import React from 'react'
const Buttons = ({content}) => {
  return (
    <div>
      <>
      <button className="border border-tertiary text-tertiary rounded py-2 px-4 text-[clamp(16px,2.1vw,18px)] font-medium font-Montserrat">
        {content}
      </button>
    </>
    </div>
  )
}

export default Buttons;
