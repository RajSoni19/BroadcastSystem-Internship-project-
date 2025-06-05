import React from 'react';
import ImportExcel from '../../../assets/icons/ImportContact.svg'

const ImportPopup = ({ onClose }) => {
    return (
         <div className="fixed inset-0 bg-black/15 flex justify-center items-center z-50"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }} >
            <div className="bg-white laptop:w-[50%] 768:w-[60%] 320:w-[80%] laptop:h-fit mobile:h-[80%] mobile:overflow-scroll laptop:overflow-hidden rounded-md p-8  font-Montserrat">
                <h2 className="text-[clamp(20px,2vw,32px)] font-medium pb-8 ">Import Contacts</h2>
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
                <div className="flex justify-between 1836:flex-row mobile:flex-col items-center gap-5 pb-4 pt-10  ">
                    <p className="flex 1836:justify-start mobile:justify-center text-[clamp(16px,2.7vw,20px)]">Please download the sample excel file to upload your contacts.</p>
                    <button className="border border-blue text-blue px-4 py-2 text-[clamp(16px,2.5vw,18px)] rounded-md w-auto ">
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
              <span className="block text-[clamp(14px,2.1vw,16px)] mb-[1%]">.xslv and .csv only</span>
              <span className="font-bold text-black text-[clamp(16px,2.1vw,20px)]">Drag & Drop or <span className="text-blue cursor-pointer">Browse</span></span>
            </div>
                <div className="flex  700:justify-end mobile:justify-center 550:flex-row mobile:flex-col gap-4 pt-11 text-[clamp(16px,2.1vw,18px)]">
                    <button className="bg-blue text-white px-6 py-2 rounded-md">Upload</button>
                    <button onClick={onClose} className="border border-blue text-blue px-6 py-2 rounded-md cursor-pointer">Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default ImportPopup;