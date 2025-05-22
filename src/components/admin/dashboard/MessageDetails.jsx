import React from 'react'
import MessageDetailsCard from './MessageDetailsCard'
import { Link } from 'react-router-dom'

const MessageDetails = () => {
  return (
    <div className='flex  pt-10 gap-4'>
      {/* <Link to='#'> */}
      <MessageDetailsCard linkto=''/>
      {/* </Link> */}

      {/* <Link to="/admin/sms_sent"> */}
        <MessageDetailsCard title='Message Sent' value={40} bgcolor={'bg-gradient-to-br from-[#CF74ED] to-[#841DAC]'} linkto='/admin/sms_sent' />
      {/* </Link> */}
      {/* <Link to='/admin/sms_failed'> */}
        <MessageDetailsCard title='Message Failed' value={16} bgcolor={'bg-gradient-to-br from-[#DE5753] to-[#960001]'} linkto='/admin/sms_failed' />
      {/* </Link> */}

      {/* <Link to='/admin/sms_receive'> */}
        <MessageDetailsCard title='Message Received ' value={2} bgcolor={'bg-gradient-to-br from-[#55B27B] to-[#007B72]'} linkto='/admin/sms_receive'/>
      {/* </Link> */}
    </div>
  )
}

export default MessageDetails

