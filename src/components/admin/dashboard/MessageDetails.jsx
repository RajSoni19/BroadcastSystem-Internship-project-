import React from 'react'
import MessageDetailsCard from './MessageDetailsCard'

const MessageDetails = () => {
  return (
    <div className='flex justify-center w-full pt-10 gap-4'>
        <MessageDetailsCard />
        <MessageDetailsCard title='Message Sent' value={40}  bgcolor={ 'bg-gradient-to-br from-[#CF74ED] to-[#841DAC]'} />
        <MessageDetailsCard title='Message Failed' value={16} bgcolor={ 'bg-gradient-to-br from-[#DE5753] to-[#960001]'}/>
        <MessageDetailsCard title='Message Received ' value={2} bgcolor={ 'bg-gradient-to-br from-[#55B27B] to-[#007B72]'}/>
    </div>
  )
}

export default MessageDetails

