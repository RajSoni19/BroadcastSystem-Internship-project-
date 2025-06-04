import React from 'react';

const RecurringChanges = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black/30 flex justify-center items-center z-50" // Changed bg-black/30 to bg-black
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {/*------------------------------Main Container----------------------------*/}
      <div className='laptop:w-[45%] desktop:w-[45%] mobile:w-[85%] tablet:w-[50%] bg-white rounded-2xl p-8 flex flex-col'> 

        <div className='flex items-start font-Montserrat'> 
          <div className='flex flex-col gap-6'>
          
            <div className='font-Montserrat text-[clamp(20px,2.5vw,24px)] font-medium mb-2'>Recurring Charges</div>
        
            <div className='font-Montserrat text-[clamp(16px,2.5vw,20px)] text-black '>
              We will be charging a sum of <span className='text-tertiary'>$10.00 every month</span> which is mandatory. The following services will be provided in this.
              <ul className='list-disc pl-5 mt-2 space-y-1'>
                <li>Setting up of the user's account.</li>
                <li>Providing a dedicated number for messaging.</li>
                <li>Service charge for setting up the WhatsApp number.</li>
                <li>Account maintenance.</li>
              </ul>
            </div>
          </div>
        </div>

        {/*------------------------------Button----------------------------*/}

        <div className='flex justify-center mt-8'> 
          <button 
            className='text-white bg-tertiary hover:bg-blue-600 text-[clamp(16px,2.5vw,20px)] px-6 py-2 font-medium font-Montserrat rounded-md' 
            onClick={onClose}
          >
            Close
          </button> 
        </div>
      </div>
    </div>
  );
};

export default RecurringChanges;

