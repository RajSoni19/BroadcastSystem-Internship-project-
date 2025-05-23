import React, { useRef, useEffect } from 'react';
import ImportExcel from '../../../assets/icons/ImportContact.svg'

const ImportPopup = ({ onClose }) => {
    const modalRef = useRef(null);
    
    useEffect(() => {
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

    return (
        <div className="fixed inset-0 bg-black/30  flex justify-center h-auto items-center z-50 font-Montserrat">
            <div ref={modalRef} className="bg-white w-[50%] rounded-md p-8  font-Montserrat">
                <h2 className="text-[32px] pb-8 ">Import Contacts</h2>
        {/* -----------------------------------------------------------------------------------------Country Code div-------------------------------------------------------------- */}
                <div>
                    <fieldset className=' border-[1.5px] border-bordercolor px-3 rounded-lg text-[13px]  '>
                        <legend className=''>Country Code</legend>
                        <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px] flex justify-center text-[16px]'>
                            <option value="Whatsapp Template" className='' >USA(+1)</option>
                            <option value="1" className='w-3'>India(+91)</option>
                        </select>
                    </fieldset>
                </div>
        {/* ---------------------------------------------------------------------------------------File Input Box---------------------------------------------------------------------- */}
                <div className="flex justify-between items-center gap-5 pb-4 pt-10 text-[20px]">
                    <p className="">Please download the sample excel file to upload your contacts.</p>
                    <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md ">
                        Sample Excel File
                    </button>
                </div>
                
    
            <div className="flex flex-col items-center justify-center font-family-montserrat font-normal border-2 border-dashed rounded text-center text-grey p-8 relative">
              {/* --------------------------------------------------------------------------------------File Upload Field------------------------------------------------------------------------------------------------------------------------ */}
              <input type="file" name="file" id="file-upload" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10" onChange={e => {
                if (e.target.files && e.target.files[0]) {
                  alert(`Selected file: ${e.target.files[0].name}`);
                }
              }} />
              <img src={ImportExcel} alt="" className='pb-4'/>
              <span className="block text-4 mb-[1%]">.xslv and .csv only</span>
              <span className="font-bold text-black text-[16px]">Drag & Drop or <span className="text-blue cursor-pointer">Browse</span></span>
            </div>
                <div className="flex justify-end space-x-4 pt-11 text-[18px]">
                    <button className="bg-blue text-white px-6 py-2 rounded-md">Upload</button>
                    <button onClick={onClose} className="border border-blue text-blue px-6 py-2 rounded-md cursor-pointer">Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default ImportPopup;