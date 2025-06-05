import React, { useState } from 'react';
import BroadcastTable from './BroadcastTable';
import EntitySearch from '../EntitySearch';
import AddButton from '../../common/AddButton';
import Pagination from '../../common/Pagination';
import CreateList from '../popupbuttons/CreateList';
import DeletePopup from '../popupbuttons/DeletePopup';
import DeletIcon from '../../../assets/icons/Dustbin.svg';

const Contacts = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [listName, setListName] = useState('');
  const [showDelete, setShowDelete] = useState(false);


  const openPopup = (name = '') => {
    setListName(name);
    setIsPopupOpen(true);
  };

  const handleUpdate = () => {
    console.log('List name updated to:', listName);
    setIsPopupOpen(false);
  };

  const handleCancel = () => {
    setIsPopupOpen(false);
  };

  const handleDeleteConfirm = () => {
    console.log('Broadcast list deleted!');
    setIsDeletePopupOpen(false);
  };

  return (
    <>
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
        >
          <div className='p-4 laptop:w-[35%] mobile:w-[75%] bg-white  rounded  font-Montserrat' >
            <CreateList
              value={listName}
              onChange={setListName}
              onUpdate={handleUpdate}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}

      {isDeletePopupOpen && (
        <DeletePopup
          onCancel={() => setIsDeletePopupOpen(false)}
          onDelete={handleDeleteConfirm}
        />
      )}
      <div className='w-full h-full font-Montserrat relative z-0'>
        <p className='pt-10 pb-6 text-[clamp(18px,2.61vw,24px)] font-medium mobile:px-4 laptop:px-5 tablet:px-8'>Manage Contacts</p>
        <div className='laptop:px-5'>
          <div className='bg-white -z-10 h-[70%] overflow-scroll rounded-lg'>
            <div className='py-[34px] pl-6 flex 428:flex-row mobile:flex-col justify-end pr-6 gap-4'>
              {showDelete && (
                <button
                  className='border border-blue text-blue cursor-pointer px-4 py-2 flex gap-2 justify-center items-center rounded-lg hover:bg-blue-50'
                  onClick={() => setIsDeletePopupOpen(true)}
                >
                  <img src={DeletIcon} alt="Delete" className='h-5 w-[16.97px]' />
                  Delete Lists
                </button>
              )}

              <AddButton content="Create List" onClick={() => openPopup()} />
            </div>

            <div className='pt-4 '>
              <EntitySearch />
            </div>
            <BroadcastTable openEditPopup={openPopup} setShowDelete={setShowDelete} />
            <div className='pb pr-6'>
              <Pagination />
            </div>
          </div>
        </div>


      </div>
    </>
  );
};

export default Contacts;
