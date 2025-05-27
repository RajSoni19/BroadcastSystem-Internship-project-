import React from 'react'
import EntitySearch from '../EntitySearch'
import Pagination from '../../common/Pagination'
import Test1Table from '../Test1Table'
import ButtonsTest1 from './ButtonsTest1'
import Filter from './Filter'
import BackButton from '../../../assets/icons/Back.svg'
import { Link } from 'react-router-dom'

const ManageContactsTest1 = () => {
  return (
    <div className='  pb-[54px] w-full font-Montserrat'>

      <div className='flex justify-between pt-10 pb-6 '>
       
        <p className='text-[clamp(18px,2.1vw,24px)]'>Manage Contacts</p>
        
        <Link to="/admin/contacts" className='flex gap-2 text-lg ' >
          <img src={BackButton} alt="Back Button" className='w-1.5 h-3 mt-[5px]'  />
          Back
        </Link>
        
      </div>
      <div className='bg-white rounded-lg '>
        <div className='pr-6'>
          <ButtonsTest1 />
          <Filter />
        </div>
        <div className='pl-6 pr-6 '>
        <EntitySearch />
        </div>
        <Test1Table />
        <div className='pr-6 '>
        <Pagination/>
        </div>
      </div>


    </div>
  )
}

export default ManageContactsTest1

