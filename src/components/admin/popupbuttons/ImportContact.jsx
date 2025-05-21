import React from 'react';
import ImportExcel from '../../../assets/icons/ImportContact.svg'

const ImportPopup = ({ onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/30 bg-opacity-30 flex justify-center items-center z-50 font-Montserrat">
            <div className="bg-white  rounded-md p-8 shadow-lg">
                <h2 className="text-2xl font-semibold mb-4">Import Contacts</h2>
        {/* ----------------------------------------------------------------Country Code div-------------------------------------------------------------- */}
                <div>
                    <fieldset className=' border-[1.5px] border-bordercolor px-3 rounded-lg text-[13px]'>
                        <legend className=''>Country Code</legend>
                        <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px] flex justify-center text-[16px]'>
                            <option value="Whatsapp Template" className='' >USA(+1)</option>
                            <option value="1" className='w-3'>India(+91)</option>
                        </select>
                    </fieldset>
                </div>
        {/* -------------------------------------------------------------------File Input Box---------------------------------------------------------------------- */}
                <div className="flex justify-between items-center gap-5 pb-4 pt-4">
                    <p className="text-gray-700">Please download the sample excel file to upload your contacts.</p>
                    <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md text-sm">
                        Sample Excel File
                    </button>
                </div>

                <div className="border-2 border-dashed border-bordercolor rounded-md py-10 flex flex-col items-center justify-center text-center mb-4">
                    <img src={ImportExcel} alt="Excel" className="w-12 mb-4" />
                    <p className="text-gray-500">.xlsx and .csv only</p>
                    <p className="mt-2 ">
                        <b>Drag & Dropor </b> or <span className='text-blue font-semibold'> Browse </span>
                    </p>
                </div>

                <div className="flex justify-end space-x-4">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-md">Upload</button>
                    <button onClick={onClose} className="border border-blue-600 text-blue-600 px-6 py-2 rounded-md">Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default ImportPopup;
