import React from 'react'
import BroadcastTable from './BroadcastTable'
import EntitySearch from '../EntitySearch'
import DeleteListButton from './DeleteListButton'
import AddButton from '../../common/AddButton'
import Pagination from '../../common/Pagination'

// ---------------------------------------------------------------------Main Contact Page--------------------------------------------------
const Contacts = () => {
  return (
    <div className=' w-full font-Montserrat '>
        
        <p className='pt-10 pb-6 text-2xl'>Manage Contacts</p>
        <div className='bg-white rounded-lg'>
            {/* <DeleteListButton/> */}
            <div className='py-[34px] w-full flex justify-end pr-4'>
            <AddButton content="Create List" />
            </div>
           
            <EntitySearch/>
            <BroadcastTable/>
            <Pagination/>
        </div>
    </div>
  )
}

export default Contacts