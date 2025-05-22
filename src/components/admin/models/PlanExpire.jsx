import React, { useState ,useEffect,useRef } from 'react'
import plan from '../../../assets/icons/PlanExpire.svg'

{/*---PlanExpire  for handling plan expiry and saving draft---*/}
const PlanExpire = ({ onClose, onSave }) => {

  const modalRef = useRef(null);

  useEffect(() => {
    {/*---Close  when clicking outside---*/}
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  const [send, showsend] = useState('');
  return (
  // {/*--- overlay---*/}
    <div className="fixed inset-0 bg-black/30 bg-opacity-30 flex justify-center items-center z-50">
      {/*--- content box---*/}
      <div 
        ref={modalRef}
        className="bg-white rounded-lg shadow-lg p-6 w-[643px] font-Montserrat">
        {/*---Plan expire icon---*/}
        <img src={plan} alt="Revoke Icon" className="mx-auto mb-6" />
        {/*---Balance warning message---*/}
        <p className="font-normal">
          Your current balance is $10.00, you need $5.00 more to send message. Please add balance to your account.
        </p>
        {/*---Save as draft checkbox---*/}
        <div className='flex items-center mt-5 mb-4.5 '>   
          <p >
            <input className='h-4 w-6' type='checkbox'></input>
            Save current message as draft
          </p>
        </div>
        {/*---Draft name input---*/}
        <input
          type="text"
          placeholder="Draft Name"
          value={send}
          onChange={(e) => showsend(e.target.value)}
          className="w-full border border-grey rounded px-3 py-2 mb-4"
        />
        {/*---Action buttons---*/}
        <div className="flex justify-center gap-3 mt-5 mb-2">
          <button className="bg-blue text-white px-14 py-1 rounded"
            onClick={() => onSave(send)}
          >
            Save 
          </button>
          <button
            className="border border-blue text-blue px-7 py-1 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

{/*---Export PlanExpire modal---*/}
export default PlanExpire
