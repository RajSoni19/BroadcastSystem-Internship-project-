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
      <p className='text-[24px] pt-[40px] pb-[24px]'> Template</p>
      <div className='bg-white rounded-lg '>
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
        <div className='pb-[96px] pr-6 pl-6'>
        <Pagination />
        </div>
      </div>
    </div>

  )
} 

export default TemplateTable