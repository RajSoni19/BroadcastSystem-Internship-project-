import React, { useState } from 'react';
import Dropdown from '../../components/admin/dropdown';
import Buttons from '../../components/admin/BillingComponents/Buttons';
import EntitySearch from '../../components/admin/EntitySearch';
import err from '../../assets/icons/note.svg';
// import ReactCustomTextEditor from '../../../node_modules/react-custom-text-editor';


const MessageEmail = () => {

  {/*-----------------------------------------------------------------Function to handle editor content change------------------------------------*/}
  const handleChange = (html) => {
    console.log('Editor content:', html);
  };

  return (
    <div className='w-full mt-10 px-6 h-auto bg-white'>

      {/*-----------------------------------------------------------------Container for "To" and "Subject" fields------------------------------------*/}
      <div className='flex w-full gap-4 mt-[148px]'>

        {/*-----------------------------------------------------------------"To" field (read-only)------------------------------------*/}
        <div className="relative flex flex-col w-1/2">
          <label
            htmlFor="to"
            className="absolute -top-2 left-3 text-xs text-tertiary bg-white px-1 z-10">
            To<span className="text-red-500">*</span>
          </label>
          <input
            id="to"
            type="text"
            value="All"
            readOnly
            className="h-[50px] border border-tertiary rounded-md px-3 pt-2.5 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/*-----------------------------------------------------------------"Subject" input field------------------------------------*/}
        <div className="relative flex flex-col w-1/2">
          <input
            id="subject"
            type="text"
            placeholder="Subject *"
            className="h-[50px] border border-litegray rounded-md px-3 pt-2.5"
          />
        </div>

      </div>

      {/*-----------------------------------------------------------------Dropdown component for selecting entity or category------------------------------------*/}
      <div className='flex flex-col w-1/2'>
        <Dropdown />
      </div>

      {/*-----------------------------------------------------------------Email text section label------------------------------------*/}
      <div>
        <p className='mt-[40px]'>Email:</p>
      </div>

      <div>Text Editor is remaining to add</div>

      {/*-----------------------------------------------------------------Section for uploading files and draft options------------------------------------*/}
      <div>
        <p className='text-xl font-medium font-Montserrat'>Upload Files</p>
        <div className='flex justify-end gap-4 flex-wrap'>
          <button className="bg-white text-tertiary text-lg px-6 py-2 rounded-md border border-tertiary font-medium">
            Save As Draft
          </button>
          <button className="border border-tertiary text-tertiary text-lg px-6 py-2 rounded-md font-medium">
            Select From Draft
          </button>
        </div>
      </div>

      {/*-----------------------------------------------------------------Checkbox to enable scheduling the email------------------------------------*/}
      <div>
        <div className='flex gap-[8px] '>
          <input type='checkbox' className='w-[24px] h-[24px]'></input>
          <p className='font-Montserrat font-normal text-base text-black'>Schedule Message</p>
        </div>
      </div>

      {/*-----------------------------------------------------------------Datetime input to select scheduled time------------------------------------*/}
      <div className="relative flex flex-col w-1/2 mt-[20px]">
        <label
          htmlFor="to"
          className="absolute -top-2 left-3 text-xs text-grey bg-white px-1 z-10">
          Schedule
        </label>
        <input
          id="to"
          type='datetime-local'
          value="All"
          className="h-[50px] border border-grey rounded-md px-3 pt-2.5 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/*-----------------------------------------------------------------Note with an icon about email scheduling limits------------------------------------*/}
      <div className='flex gap-1 mt-[20px]'>
        <img src={err} />
        <p>Note:  You can choose to send an email every 15 minutes and only for 3 days.</p>
      </div>

      {/*-----------------------------------------------------------------Footer with navigation buttons------------------------------------*/}
      <div className='flex justify-end gap-4 flex-wrap'>
        <button className="bg-white text-tertiary text-lg px-6 py-2 rounded-md border border-tertiary font-medium">
          Previous
        </button>
        <button className="border bg-tertiary text-white text-lg px-6 py-2 rounded-md font-bold">
          Send
        </button>
      </div>

    </div>
  );
};

export default MessageEmail;
