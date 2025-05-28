import React from 'react'
import TempTable from './TempTable'
import AddTemplate from './AddTemplate'
import EntitySearch from '../EntitySearch'
import SelectTemplate from './SelectTemplate'
import Pagination from '../../common/Pagination'
import EmailTemplatesDropdown from './EmailTemplatesDropdown'

const TemplateTable = () => {
  return (
    <div className='  w-full font-Montserrat '>
      <p className='text-[24px] pt-[40px] pb-[24px] mobile:pl-8 laptop:pl-0'> Template</p>
      <div className='bg-white rounded-lg h-[calc(100%-16vh)] overflow-scroll'>
        <div className='flex tablet:flex-row mobile:flex-col place-content-between tablet:gap-10 mobile:gap-5 items-center px-[24px] '>
           {/* <SelectTemplate/> */}
           <EmailTemplatesDropdown label="Templates"
                  options={['Whatsapp Template','Email Template']}/>
          <AddTemplate/>
        </div>
        <div className='pl-6 pr-6'>
        <EntitySearch />
        </div>
        <TempTable />
        <div className='pb-10 pr-6 pl-6'>
        <Pagination />
        </div>
      </div>
    </div>

  )
} 

export default TemplateTable