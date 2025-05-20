import err from '../../assets/icons/note.svg';
import Dropdown from '../../components/admin/Dropdown';
// import ReactCustomTextEditor from '../../../node_modules/react-custom-text-editor';
import { useNavigate } from 'react-router-dom';
// import Description from '../../components/common/Description';
import Card from '../../components/admin/templetes/Card.jsx';
import CardGrid from '../../components/admin/templetes/CardGrid.jsx';
import MessageHeaderFlow from '../../components/admin/messages/MessageHeaderFlow.jsx';
import SearchDropdown from '../../components/admin/messages/SearchDropDown.jsx';



const MessageEmail = () => {

  const navigate = useNavigate();


  {/*-----------------------------------------------------------------Function to handle editor content change------------------------------------*/ }
  const handleChange = (html) => {
    console.log('Editor content:', html);
  };

  return (

      <div className='w-full mt-10 px-6  bg-white'>

        <div className='mt-[41px]'>
          <MessageHeaderFlow 
           Howsend={'Email'}
           Whomsend={'All'}
           howColor="bg-tertiary text-white border-tertiary"
           whomColor="bg-tertiary text-white border-tertiary"
           Arrow1bg='border-l-blue'
           Arrow2bg='border-l-blue'/>
        </div>

        {/*-----------------------------------------------------------------Container for "To" and "Subject" fields------------------------------------*/}
        <div className='flex w-full gap-4 mt-[48px]'>

          {/*-----------------------------------------------------------------"To" field (read-only)------------------------------------*/}
          <SearchDropdown
           label='To' 
           options={[
              "Craig Vaccaro - craig@gmail.com",
              "Davis Donin   - davis@yahoo.com",
              "Brandon Schleifer - brandon@gmail.com"  
          ]}
          />

          {/*-----------------------------------------------------------------"Subject" input field------------------------------------*/}
          <SearchDropdown/>

        </div>

        {/*-----------------------------------------------------------------Dropdown component for selecting entity or category------------------------------------*/}
        <div className='flex flex-col w-1/2'>
          <Dropdown />
        </div>
        <div>
          <CardGrid />
        </div>

        {/*-----------------------------------------------------------------Email text section label------------------------------------*/}
        <div>
          <p className='mt-[40px]'>Email:</p>
        </div>

        <div>

        </div>

        {/*-----------------------------------------------------------------Section for uploading files and draft options------------------------------------*/}
        <div>
          <p className='text-xl font-medium font-Montserrat'>Upload Files</p>
          <div className='flex justify-end gap-4 flex-wrap'>
            <button className="bg-white text-tertiary text-lg px-6 py-2 rounded-md border border-tertiary font-medium cursor-pointer">
              Save As Draft
            </button>
            <button onClick={() => navigate('/admin/hello')} className="border border-tertiary text-tertiary text-lg px-6 py-2 rounded-md font-medium cursor-pointer">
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
            className="absolute  -top-2 left-3 text-xs text-grey bg-white px-1 z-10">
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
