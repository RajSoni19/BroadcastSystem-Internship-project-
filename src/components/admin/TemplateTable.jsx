import React from 'react'
import Pagination from './Pagination'
import TempTable from './TempTable'
import AddTemplate from './AddTemplate'
import SelectTemplate from '../SelectTemplate'


const TemplateTable = () => {
  return (
    <div className='bg-white p-[20px]'>
        <div className='flex flex-row place-content-between '>
            <SelectTemplate/>
            <AddTemplate/>  
        </div>
        
        <TempTable/>
        <Pagination/>
    </div>
  )
}

export default TemplateTable