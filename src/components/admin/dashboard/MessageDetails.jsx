import React from 'react'
import MessageDetailsCard from './MessageDetailsCard'

const MessageDetails = () => {
  return (
    <div className='flex justify-between pt-10'>
        <MessageDetailsCard />
        <MessageDetailsCard title='Message Sent' value={40}  />
        <MessageDetailsCard title='Message Failed' value={16} />
        <MessageDetailsCard title='Message Received ' value={2}/>
    </div>
  )
}

export default MessageDetails

