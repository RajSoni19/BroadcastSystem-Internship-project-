
import React from 'react'
// import Plusicon from '../../../assets/icons/Plus.svg'
import Blueplus from '../../../assets/icons/Blueplus.svg'
import ImportIcon from '../../../assets/icons/Import.svg'
import ExportIcon from '../../../assets/icons/Export.svg'
import DeleteIcon from '../../../assets/icons/DeleteIcon.svg'
import { Link } from 'react-router-dom'
import AddButton from '../../common/AddButton'
import Buttons from '../BillingComponents/Buttons'

const ButtonsTest1 = () => {
    // -------------------------------------------------Add, Other List , Import, Export, Delete Contact Buttons----------------------------------------
    return (
        <div className='font-Montserrat py-[33px] flex '>
            <div className='flex w-[10%] pl-11'>
                <p className='text-2xl '>Test-1 </p>
            </div>
            <div className=" w-full flex justify-end space-x-[20px] ">

                <AddButton content="Add Contacts" to="/admin/AddContact" />

                <button className="border border-blue-600  px-[24px] py-[10px] text-blue-600 text-[16px] rounded-[5px] flex"  >
                    <Link to="/admin/OtherListContact" className='flex'>
                        <img src={Blueplus} alt='plus' className=' pr-5' />
                        Other List Contact
                    </Link>
                </button>
                <button className="border border-blue-600  px-[24px] py-[10px] text-blue-600 text-[16px] rounded-[5px] flex"  >
                    <img src={ImportIcon} alt='plus' className=' pr-5' />
                    Import Contact
                </button>
                <button className="border border-blue-600  px-[24px] py-[10px] text-blue-600 text-[16px] rounded-[5px] flex"  >
                    <img src={ExportIcon} alt='plus' className=' pr-5' />
                    Export Excel
                </button>
                <button className="border border-blue-600  px-[24px] py-[10px] text-blue-600 text-[16px] rounded-[5px] flex"  >
                    <img src={DeleteIcon} alt='plus' className=' pr-5' />
                    Delete Contacts
                </button>
            </div>



        </div>
    )
}

export default ButtonsTest1