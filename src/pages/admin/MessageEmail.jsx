import React, { useState } from 'react';
import err from '../../assets/icons/note.svg';
import Dropdown from '../../components/admin/Dropdown';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../../components/admin/templetes/Card.jsx';
import CardGrid from '../../components/admin/templetes/CardGrid.jsx';
import MessageHeaderFlow from '../../components/admin/messages/MessageHeaderFlow.jsx';
import SearchDropdown from '../../components/admin/messages/SearchDropDown.jsx';
import SaveDraft from '../../components/admin/models/SaveDraft'; 
import Send from '../../components/admin/models/PlanExpire.jsx'
import MobileHeaderFlow from '../../components/admin/messages/MobileHeaderFlow.jsx';
import ReactCustomTextEditor from 'react-custom-text-editor';
// import "react-custom-text-editor/app-style";
import "react-custom-text-editor/index-style";

const MessageEmail = () => {
  const navigate = useNavigate();
  const [showSaveDraft, setShowSaveDraft] = useState(false); 
  const [showsend,setShowsend]=useState(false);


  
  const handleSaveDraft = (draftName) => {
    console.log('Draft Name Saved:', draftName);
    
  };

  const handleChange = (html) => {
    console.log('Editor content:', html);
  };

  return (
    <div className='w-full mt-10 px-6 bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]'>
      <div className='mt-[41px]'>
        <MobileHeaderFlow 
  activeStep={2} 
  subtitles={["Email", "All", ""]}
 />
        <MessageHeaderFlow
          Howsend={'Email'}
          Whomsend={'All'}
          howColor="bg-tertiary text-white border-tertiary"
          whomColor="bg-tertiary text-white border-tertiary"
          Arrow1bg='border-l-blue'
          Arrow2bg='border-l-blue'
        />
      </div>

      <div className=' mobile:flex-none 830:flex w-full gap-4 mobile:space-y-4 800:space-y-0 mt-[48px]'>
        <SearchDropdown
          label='To'
          options={[
            "Craig Vaccaro - craig@gmail.com",
            "Davis Donin   - davis@yahoo.com",
            "Brandon Schleifer - brandon@gmail.com"
          ]}
         />
        <SearchDropdown />
      </div>

      <div className='mt-[32px] mb-[40px] mobile:w-full 500:w-[49.5%]'>
        <Dropdown />
       </div>
      
      <div>
        <CardGrid />
      </div>

      <div>
        <p className='mt-[40px] font-Montserrat text-lg'>Email:</p>
      </div>

      <div>
        <ReactCustomTextEditor
                placeholder="Start typing here..."
        />
      </div>

      {/* Upload & Draft buttons */}
      <div>
        <p className='text-xl font-medium mt-[62px] font-Montserrat'>Uploaded Files</p>
      </div>
      
        <div className='mobile:flex gap-4 mobile:justify-center tablet:justify-end '>
          <button
            onClick={() => setShowSaveDraft(true)} 
            className="bg-white text-tertiary  px-6 py-2 text-lg rounded-md border border-tertiary font-medium cursor-pointer"
          >
            Save As Draft
          </button>

          <Link to="/admin/sel_draft">
          <button
            className="border border-tertiary text-tertiary text-lg px-6 py-2 rounded-md font-medium cursor-pointer"
          >
            
            Select From Draft
          </button>
          </Link>
        </div>
      

      <div>
        <div className='flex gap-[8px] '>
          <input type='checkbox' className='w-[24px] h-[24px]' />
          <p className='font-Montserrat font-normal text-base text-black'>Schedule Message</p>
        </div>
      </div>

      <div className="relative flex flex-col mobile:w-full 768:w-1/2 mt-[20px]">
        <label
          htmlFor="to"
          className="absolute -top-2 left-3 text-xs text-grey bg-white px-1 z-10"
        >
          Schedule
        </label>
        <input
          id="to"
          type="datetime-local"
          defaultValue="2025-05-20T14:30"
          className="h-[50px] border border-grey rounded-md px-3 pt-2.5 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className='flex gap-1 mt-[20px]'>
        <img src={err} />
        <p>Note: You can choose to send an email every 15 minutes and only for 3 days.</p>
      </div>

      <div className='flex justify-end gap-4 flex-wrap mb-9'>
       <Link to="/admin/message-2">  
         <button className="bg-white text-tertiary text-lg px-6 py-2 rounded-md border border-tertiary font-medium">
          Previous
        </button>
        </Link>


        <button className="border bg-tertiary text-white text-lg px-6 py-2 rounded-md font-bold"
         onClick={() => setShowsend(true)} 
        >
           
          Send
        </button>
      </div>

     
      {showSaveDraft && (
        <SaveDraft
          onClose={() => setShowSaveDraft(false)}
          onSave={handleSaveDraft}
        />
      )}

      {showsend && (
           <Send
           onClose={()=>setShowsend(false)}
            onSave={handleSaveDraft}
           />
      )}
      


    </div>
  );
};

export default MessageEmail;
