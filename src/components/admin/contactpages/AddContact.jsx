import React from 'react'
import ContactForm from './ContactForm'

const AddContact = () => {
  return (
    <div className='w-full'>
        <ContactForm text="Add Contact" link='/admin/ManageContactsTest1'/>
    </div>
  )
}

export default AddContact