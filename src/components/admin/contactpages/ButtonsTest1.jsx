import { useState } from 'react';
import { Link } from 'react-router-dom';
import Blueplus from '../../../assets/icons/Blueplus.svg';
import DeleteIcon from '../../../assets/icons/DeleteIcon.svg';
import ExportIcon from '../../../assets/icons/Export.svg';
import ImportIcon from '../../../assets/icons/Import.svg';
import AddButton from '../../common/AddButton';
import ContactDelete from '../popupbuttons/ContactDelete';
import ImportContact from '../popupbuttons/ImportContact';
import ExportContact from '../popupbuttons/ExportContact';

const ButtonsTest1 = () => {
    const [showDeletePopup, setShowDeletePopup] = useState(false);
    const [showImportPopup, setShowImportPopup] = useState(false);
    const [showExportPopup, setShowExportPopup] = useState(false);

    return (
        <>
            
            <div className='font-Montserrat py-[33px] flex 1637:flex-row flex-col '>
                <div className='768:w-[15%] 428:w-full pl-11'>
                <p className='text-2xl '>Test-1 </p>
            </div>
                <div className=" w-full flex pl-11 1637:justify-end 1333:justify-start 768:gap-5 428:gap-4 ">
                    <div className=' gap-5 grid  1637:grid-cols-5 1457:grid-cols-5 1250:grid-cols-4 1042:grid-cols-3 laptop:grid-cols-3 878:grid-cols-4 768:grid-cols-3 475:grid-cols-2 300:grid-cols-1 text-[clamp(16px,1vw,18px)] '>
                        <AddButton content="Add Contacts" to="/admin/AddContact" />

                        <button className="border border-blue  justify-center items-center  gap-5 text-blue  rounded-[5px] flex">
                            <Link to="/admin/OtherListContact" className='flex'>
                                <img src={Blueplus} alt='plus' className='  h-5 w-6' />
                                Other List Contact
                            </Link>
                        </button>

                        <button
                            className="cursor-pointer border border-blue px-2 py-2 gap-2 justify-center items-center text-blue  rounded-[5px] flex"
                            onClick={() => setShowImportPopup(true)}
                        >
                            <img src={ImportIcon} alt='plus' className='  h-5 w-6' />
                            Import Contact
                        </button>

                        {/* <div className='flex justify-center laptop:gap-5 428:gap-4 text-[clamp(16px,3vw,18px)]'> */}
                        <button
                            className="text-[clamp(16px,3vw,18px)] cursor-pointer px-2 py-2 border border-blue  text-blue  rounded-[5px] flex justify-center items-center gap-2"
                            onClick={() => setShowExportPopup(true)} // 
                        >
                            <img src={ExportIcon} alt='plus' className=' h-5 w-6' />
                            Export Excel
                        </button>

                        <button
                            className="border border-blue  text-blue justify-center items-center px-2 py-2 gap-2 rounded-[5px] cursor-pointer flex"
                            onClick={() => setShowDeletePopup(true)}
                        >
                            <img src={DeleteIcon} alt='plus' className='h-5 w-6' />
                            Delete Contacts
                        </button>
                    </div>
                    {/* </div> */}
                </div>
            </div>

            {showDeletePopup && (
                <ContactDelete onClose={() => setShowDeletePopup(false)} />
            )}

            {showImportPopup && (
                <ImportContact onClose={() => setShowImportPopup(false)} />
            )}

            {showExportPopup && (
                <ExportContact onClose={() => setShowExportPopup(false)} />
            )}
        </>
    );
};

export default ButtonsTest1;
