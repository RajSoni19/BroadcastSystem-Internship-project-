import React from 'react'
import TempTable from './TempTable'
import AddTemplate from './AddTemplate'
import EntitySearch from '../EntitySearch'
import SelectTemplate from './SelectTemplate'
import Pagination from '../../common/Pagination'

const TemplateTable = () => {
  return (
    <div className=' pl-[20px] w-full pb-[54px] pr-[32px] font-Montserrat '>
      <p className='text-[24px] pt-[40px] pb-[24px]'> Template</p>
      <div className='bg-white rounded-lg '>
        <div className='flex flex-row place-content-between  px-[24px] '>
           <SelectTemplate/>
          <AddTemplate/>
        </div>
        <EntitySearch />
        <TempTable />
        <Pagination />
      </div>
    </div>

  )
} 

export default TemplateTable