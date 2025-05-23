import {React , useRef,useEffect}from 'react';
import cross from '../../../assets/icons/Cross.svg';

const ExportExcelPopupSent = ({ onClose }) => {
    const menuRef = useRef(null);
      
        useEffect(() => {
          const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
              onClose();
            }
          };
      
          document.addEventListener('mousedown', handleClickOutside);
          return () => document.removeEventListener('mousedown', handleClickOutside);
        }, [onClose]);
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div ref={menuRef} className="bg-white rounded-lg shadow-lg w-[50%] h-auto p-6 flex flex-col gap-5 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-2">
          <p className="text-2xl font-medium font-Montserrat">Export Sent SMS Data</p>
          <img src={cross}/>
          
        </div>

        <div>
            <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p className='text-xl font-ml text-blue'>SMS Data</p>
            </div>
            <div className='grid grid-cols-4 text-lg font-normal mt-[24px] mb-[10pxgi]'>
                <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Name</p>
                </div>                
                <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>To</p>
                </div>                
                <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Message</p>
                </div>                
                <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Whom To Send</p>
                </div>  
                </div>
                <div className='grid grid-cols-4 text-lg font-normal'>              
                <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Message SID</p>
                </div>                
                <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Date/Time</p>
                </div>                
                <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Status</p>
                </div>                
            </div>
        </div>

        {/* Channel Permission */}
        
         <div className="mt-auto flex justify-end gap-4">
          <button
            className="px-4 py-2 bg-blue text-white hover:bg-primary-dark rounded text-sm"
          >
            Done
          </button>
         
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white text-blue border-blue border-2 rounded text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportExcelPopupSent;