import React from 'react'

function Buttons({content}) {
  return (
    <>
        <div>
            <button className="border border-tertiary text-tertiary rounded py-2 px-4 font-medium font-family-montserrat">
                    {content}
            </button>
        </div>
    
    </>
  )
}

export default Buttons
