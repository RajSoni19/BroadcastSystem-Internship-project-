import React, { useState } from 'react'
import MessageHeaderFlow from '../../components/admin/messages/MessageHeaderFlow'
import arrow from '../../assets/icons/back.svg';
import EntitySearch from '../../components/admin/EntitySearch';
import Pagination from '../../components/common/Pagination';
import udarrow from '../../assets/icons/updown.svg';
import cdot from '../../assets/icons/threedots.svg';
import { Link } from 'react-router-dom';
import DeleteDraft from '../../components/admin/models/DeleteDraft'
import DropDownDraft from '../../components/admin/models/DropDownDraft';
import EditDraft from '../../components/admin/models/EditDraftName'


const MessEmailSelDraf = () => {

  const [dropdownOpenIndex, setDropdownOpenIndex] = useState(null);
  const [deletes, setShowsdelete] = useState(false);
  const [showEditDraft, setShowsEdit] = useState(false);
  


  {/*--------------------------------------Dummy drafts data------------------------------------------*/ }
  const drafts = [
    { id: 1, name: 'Draft 1', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 2, name: 'Draft 2', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 3, name: 'Draft 3', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 4, name: 'Draft 1', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 5, name: 'Draft 5', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 6, name: 'Draft 6', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 7, name: 'Draft 7', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 8, name: 'Draft 8', message: 'Hello, draft message draft message draft message draft message...' },
  ];

  return (
    <>
      {deletes && (
        <DeleteDraft
          onClose={() => setShowsdelete(false)}

        />
      )}
      {/*--------------------------------------Main screen container------------------------------------------*/}
      <div className=' w-full p-6'>
        {/*--------------------------------------White card container------------------------------------------*/}
        <div className="bg-white rounded-xl shadow-md w-full  overflow-hidden p-6">
          {/*--------------------------------------Header flow component------------------------------------------*/}
          <MessageHeaderFlow Howsend={'Email'} Whomsend={'All'} />
          {/*--------------------------------------Back button and delete button row------------------------------------------*/}
          <div className="flex justify-between items-center mt-[58px]">
            <Link to="/admin/mess_email">
              <div className=' flex items-center gap-2 cursor-pointer'>
                <img src={arrow} alt="Back" />
                <p className="text-lg font-medium text-black font-Montserrat">Back</p>
              </div>
            </Link>
            <div>
              <button className="border border-tertiary text-tertiary text-lg px-6 py-2 rounded-md font-medium"
                onClick={() => setShowsdelete(true)}
              >
                Delete Draft Messages
              </button>
            </div>
          </div>
          {/*--------------------------------------Entity search bar------------------------------------------*/}
          <div className='flex justify-between items-center '>
            <EntitySearch />
          </div>
          {/*--------------------------------------Drafts table------------------------------------------*/}
          <div className="relative w-full overflow-auto mt-4">
            <table className="w-full text-sm text-left text-black border-separate border-spacing-0">
              <thead>
                <tr className='bg-gray text-lg font-Montserrat font-medium'>
                  <th className=" ">
                    <div className="p-4">
                      <input type="checkbox" />
                    </div>
                  </th>
                  <th className=" p-4 ">No.</th>
                  <th className=" p-4  flex items-center gap-1">Draft Name
                    <img src={udarrow} alt="Sort" className="w-3 h-3 gap-" />
                  </th>
                  <th className=" p-4 ">Message
                  </th>
                  <th className=" p-4 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {/*--------------------------------------Mapping through drafts data------------------------------------------*/}
                {drafts.map((draft, index) => (
                  <tr key={draft.id} className={`text-lg font-normal ${index % 2 === 0 ? 'bg-tabrow' : 'bg-white '}`}>
                    <td className="p-4">
                      <input type="checkbox" />
                    </td>
                    <td className="p-4">{draft.id}</td>
                    <td className="p-4">{draft.name}</td>
                    <td className="p-4 truncate">{draft.message}</td>


                    <td className="p-4">
                      <div>
                        <img src={cdot} alt="Info" className="w-[20px] h-[20px]"
                          onClick={() =>
                            setDropdownOpenIndex(index === dropdownOpenIndex ? null : index)
                          }
                        />
                        {dropdownOpenIndex === index && (
                          <DropDownDraft
                            OnEditDraft={() => {
                              setShowsEdit(true);
                              setDropdownOpenIndex(null);
                            }}
                          />
                        )}
                      </div>
                    </td>


                  </tr>
                ))}
              </tbody>
            </table>

              {/*---Show EditDraft modal when showEditDraft is true---*/}
              {showEditDraft && (
                <EditDraft onClose={() => setShowsEdit(false)} />
              )}
          </div>
          {/*--------------------------------------Pagination component------------------------------------------*/}
          <Pagination />
        </div>


      </div>
    </>
  )
}

export default MessEmailSelDraf