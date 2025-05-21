import React from 'react'
import TempTable from './TempTable'
import AddTemplate from './AddTemplate'
import EntitySearch from '../EntitySearch'
import SelectTemplate from './SelectTemplate'
import Pagination from '../../common/Pagination'

const TemplateTable = () => {
  return (
    <div className='  w-full font-Montserrat '>
      <p className='text-[24px] pt-[40px] pb-[24px]'> Template</p>
      <div className='bg-white rounded-lg '>
        <div className='flex flex-row place-content-between  px-[24px] '>
           <SelectTemplate/>
          <AddTemplate/>
        </div>
        <div className='pl-6 pr-6'>
        <EntitySearch />
        </div>
        <TempTable />
        <div className='pb-[96px] pr-6 pl-6'>
        <Pagination />
        </div>
      </div>
    </div>

  )
} 

export default TemplateTable