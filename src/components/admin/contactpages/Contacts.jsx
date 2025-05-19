import React from 'react'
import BroadcastTable from './BroadcastTable'
import EntitySearch from '../EntitySearch'
import CreateListButton from './CreateListButton'
import DeleteListButton from './DeleteListButton'
import Pagination from '../../common/Pagination'

const Contacts = () => {
  return (
    <div className='font-Montserrat pl-5 pr-8'>
        
        <p className='pt-10 pb-6 text-2xl'>Manage Contacts</p>
        <div className='bg-white rounded-lg'>
            {/* <DeleteListButton/> */}
            <CreateListButton/>
            <EntitySearch/>
            <BroadcastTable/>
            <Pagination/>
        </div>
    </div>
  )
}

export default Contacts