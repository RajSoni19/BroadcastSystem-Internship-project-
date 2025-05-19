import React from 'react'
import EntitySearch from '../EntitySearch'
import Pagination from '../../common/Pagination'
import Test1Table from '../Test1Table'
import ButtonsTest1 from './ButtonsTest1'
import Filter from './Filter'
import BackButton from './../../../assets/icons/BackButton.svg'
import { Link } from 'react-router-dom'

const ManageContactsTest1 = () => {
  return (
    <div className=' pl-[20px] pb-[54px] pr-[32px] font-Montserrat'>

      <div className='flex justify-between pt-10 pb-6'>
        <p className='text-2xl '>Manage Contacts</p>
        <Link to="/admin/contacts" >
          <img src={BackButton} alt="Back Button" />
        </Link>
      </div>
      <div className='bg-white rounded-lg '>
        <div className='pr-6'>
          <ButtonsTest1 />
          <Filter />
        </div>

        <EntitySearch />
        <Test1Table />
        <Pagination />

      </div>


    </div>
  )
}

export default ManageContactsTest1