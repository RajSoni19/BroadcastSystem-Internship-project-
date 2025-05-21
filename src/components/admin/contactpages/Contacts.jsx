
import React, { useState } from 'react'
import BroadcastTable from './BroadcastTable'
import EntitySearch from '../EntitySearch'
import AddButton from '../../common/AddButton'
import Pagination from '../../common/Pagination'

import CreateList from '../popupbuttons/CreateList'

const Contacts = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [listName, setListName] = useState('')

  const openPopup = (name = '') => {
    setListName(name)
    setIsPopupOpen(true)
  }

  const handleUpdate = () => {
    console.log('List name updated to:', listName)
    setIsPopupOpen(false)
  }

  const handleCancel = () => {
    setIsPopupOpen(false)
  }

  return (
    <div className='w-full font-Montserrat relative'>
      <p className='pt-10 pb-6 text-2xl'>Manage Contacts</p>
      <div className='bg-white rounded-lg'>
        <div className='py-[34px] w-full flex justify-end pr-4'>
          <AddButton content="Create List" onClick={() => openPopup()} />
        </div>
        <EntitySearch />
        <BroadcastTable openEditPopup={openPopup} />
        <Pagination />
      </div>

{/* -----------------------------------------------------------Popup Model----------------------------------------------------------------- */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/30 bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl">
            <CreateList
              value={listName}
              onChange={setListName}
              onUpdate={handleUpdate}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Contacts
