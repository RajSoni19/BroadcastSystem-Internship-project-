import React from 'react'
import EntitySearch from '../EntitySearch'
import Pagination from '../../common/Pagination'
import Test1Table from '../Test1Table'
import ButtonsTest1 from './ButtonsTest1'
import Filter from './Filter'
import BackButton from '../../../assets/icons/Back.svg'
import { Link } from 'react-router-dom'
import TitleWithBackButton from '../../common/TitleWithBackButton'

const ManageContactsTest1 = () => {
  return (
    <div className='  pb-[54px] w-full font-Montserrat'>

      <div className='flex justify-between pt-10 pb-6 '>
        <TitleWithBackButton title="Manage Contact" path="contacts" />
      </div>
      <div className='bg-white rounded-lg h-[calc(100%-16vh)] overflow-scroll'>
        <div className='pr-6'>
          <ButtonsTest1 />
          <Filter />
        </div>
        <div className='pl-6 pr-6 '>
        <EntitySearch />
        </div>
        <Test1Table />
        <div className=' pb-24 pr-6 '>
        <Pagination/>
        </div>
      </div>


    </div>
  )
}

export default ManageContactsTest1

