import React from 'react'
const Buttons = ({content}) => {
  return (
    <div>
      <>
      <button className="border border-tertiary text-tertiary rounded py-2 px-4 font-medium font-Montserrat">
        {content}
      </button>
    </>
    </div>
  )
}

export default Buttons;
