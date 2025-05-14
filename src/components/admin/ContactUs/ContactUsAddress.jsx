import React from 'react'

const ContactUsAddress = ({ img, title, details }) => {
  return (

    <div className="p-4 w-full md:w-1/3">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 mt-1"> 
          <img src={img} alt="Location Icon" className="w-6 h-6 text-gray-600" /> 
        </div>
        <div>

          <h1 className="text-lg font-semibold text-gray-800">{title}</h1>
          <p className="text-gray-600 text-sm whitespace-pre-wrap">{details}</p> 
        </div>
      </div>
    </div>
  )
}

export default ContactUsAddress