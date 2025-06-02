import React, { useState } from 'react';
import MessageHeaderFlow from '../../components/admin/messages/MessageHeaderFlow';
import arrow from '../../assets/icons/back.svg';
import EntitySearch from '../../components/admin/EntitySearch';
import Pagination from '../../components/common/Pagination';
import udarrow from '../../assets/icons/updown.svg';
import cdot from '../../assets/icons/threedots.svg';
import { Link } from 'react-router-dom';
import DeleteDraft from '../../components/admin/models/DeleteDraft';
import DropDownDraft from '../../components/admin/models/DropDownDraft';
import EditDraft from '../../components/admin/models/EditDraftName';
import MobileHeaderFlow from '../../components/admin/messages/MobileHeaderFlow';

const MessEmailSelDraf = () => {
  const [dropdownOpenIndex, setDropdownOpenIndex] = useState(null);
  const [deletes, setShowsdelete] = useState(false);
  const [showEditDraft, setShowsEdit] = useState(false);

  const drafts = [
    { id: 1, name: 'Draft 1', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 2, name: 'Draft 2', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 3, name: 'Draft 3', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 4, name: 'Draft 4', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 5, name: 'Draft 5', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 6, name: 'Draft 6', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 7, name: 'Draft 7', message: 'Hello, draft message draft message draft message draft message...' },
    { id: 8, name: 'Draft 8', message: 'Hello, draft message draft message draft message draft message...' },
  ];

  return (
    <>
      {deletes && (
        <DeleteDraft onClose={() => setShowsdelete(false)} />
      )}

      <div className="w-full p-6">
        <div className="bg-white rounded-xl drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] w-full overflow-hidden">
          <div className='mt-[41px]'>

             <MobileHeaderFlow 
  activeStep={2} 
  subtitles={["Email", "All", ""]}
 />
 </div>
          <MessageHeaderFlow Howsend={'Email'} Whomsend={'All'} />

          <div className="flex justify-between items-center mt-[58px] p-4">
            <Link to="/admin/mess_email">
              <div className="flex items-center gap-2 cursor-pointer">
                <img src={arrow} alt="Back" />
                <p className="text-lg font-medium text-black font-Montserrat">Back</p>
              </div>
            </Link>
            <button
              className="border border-tertiary text-tertiary text-lg mobile:px-4  500:px-6 py-3 rounded-md font-medium "
              onClick={() => setShowsdelete(true)}
            >
              Delete Draft Messages
            </button>
          </div>

          
            <EntitySearch />
          

          <div className="w-full overflow-scroll mt-4">
            <table className="w-full  text-left text-black">
              <thead>
                <tr className="bg-gray text-[clamp(16px,2.1vw,18px)] font-Montserrat font-medium">
                  <th className="p-4">
                    <input type="checkbox" />
                  </th>
                  <th className="p-4">No.</th>
                  <th className="p-4 flex  items-center gap-1">
                    Draft Name
                    <img src={udarrow} alt="Sort" className="w-3 h-3" />
                  </th>
                  <th className="p-4">
                    Message 
                    <img src={udarrow} alt="Sort" className="w-3 h-3" />
                  </th>
                  <th className="p-4 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {drafts.map((draft, index) => (
                  <tr
                    key={draft.id}
                    className={`text-[clamp(16px,2.1vw,18px)] font-normal ${index % 2 === 0 ? 'bg-tabrow' : 'bg-white'}`}
                  >
                    <td className="p-4">
                      <input type="checkbox" />
                    </td>
                    <td className="p-4">{draft.id}</td>
                    <td className="p-4">{draft.name}</td>
                    <td className="p-4">{draft.message}</td>
                    <td className="p-4  z-10">
                      <div className="relative">
                        <img
                          src={cdot}
                          alt="Options"
                          className="w-[20px] h-[20px] cursor-pointer"
                          onClick={() =>
                            setDropdownOpenIndex(index === dropdownOpenIndex ? null : index)
                          }
                        />
                        {dropdownOpenIndex === index && (
                          <>
                            
                            <div
                              className="fixed inset-0 z-40"
                              onClick={() => setDropdownOpenIndex(null)}
                            ></div>
                            <div
                              className="absolute right-0 mt-2 z-50"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <DropDownDraft
                                OnEditDraft={() => {
                                  setShowsEdit(true);
                                  setDropdownOpenIndex(null);
                                }}
                              />
                            </div>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {showEditDraft && (
              <EditDraft onClose={() => setShowsEdit(false)} />
            )}
          </div>

          <Pagination />
        </div>
      </div>
    </>
  );
};

export default MessEmailSelDraf;
