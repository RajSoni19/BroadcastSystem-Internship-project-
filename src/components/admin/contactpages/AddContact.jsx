import React from 'react'
import ContactForm from './ContactForm'
import TitleWithBackButton from '../../common/TitleWithBackButton'

const AddContact = () => {
  return (
    <div className='w-full h-full'>
      
        <ContactForm text="Add Contact" link='ManageContactsTest1'/>
    </div>
  )
}

export default AddContact