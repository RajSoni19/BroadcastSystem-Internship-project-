import React from 'react';
import EntitySearch from '../../components/admin/EntitySearch';
import arrow from '../../assets/icons/Vector.svg';
import udarrow from'../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';

const ManageUser = () => {
  return (
    <>
    <div className="w-full  bg-gray-100 p-6">
      
      
      <div className="flex items-center justify-between mb-4 ">
        <div className="text-xl font-semibold font-family-montserrat text-gray-800">
          Manage Users
        </div>
        <div className="flex items-center gap-2 cursor-pointer text-blue-600">
          <img src={arrow} alt="Back"/>
          <p className="text-sm font-medium">Back</p>
        </div>
      </div>

      
      <div className="bg-white rounded-xl shadow-md w-full   h-[calc(100vh-140px)] overflow-auto p-6">
        
       
        <div className="flex items-center justify-between mb-4">
          <div className="text-base text-gray-700">
            Organization: Param Healthcare (10001)
          </div>
          <button className="text-sm font-medium bg-tertiary text-white py-2 px-4 rounded-[5px] cursor-pointer">
            + Add User
          </button>
        </div>
        <EntitySearch/>
        <div class="relative flex flex-col w-full h-auto overflow-auto text-gray-700 bg-white shadow-md rounded-lg bg-clip-border">
  <table class="w-full text-slate-800">
    <thead>
      <tr class="text-slate-500 border-b border-slate-300 bg-slate-50">
        <th className='p-4'>
            <input type='checkbox'></input>
        </th>
        <th class="p-4 flex gap-1">
          <p class="text-lg font-medium font-family-montserrat">
            Name
          </p>
          <img src={udarrow}/>
        </th>
        <th class="p-4">
          <p class="text-lg font-medium font-family-montserrat">
            Job Title
          </p>
        </th>
        <th class="p-4">
          <p class="text-lg font-medium  font-family-montserrat">
            Email
          </p>
        </th>
        <th class="p-4">
          <p class="text-lg font-medium  font-family-montserrat">
            Mobile No
          </p>
        </th>
        <th class="p-4 flex gap-2">
          <p class="text-lg font-medium  font-family-montserrat">
            Subscribe
          </p>
          <img src={udarrow}></img>
        </th>
        <th class="p-4">
          <p class="text-lg font-medium  font-family-montserrat">Status</p>
        </th>
      </tr>
    </thead>
    <tbody>
        <tr className='justify-items-center-safe'>
            <td className='p-4'>
                <input type='checkbox'></input>
            </td>
            <td>
                Paityn Culhane
            </td>
            <td>
                Recruiter
            </td>
            <td>
                troff@gmail.com
            </td>
            <td>
                +11234567890
            </td>
            <td>
                Email
            </td>
        </tr>
        <tr className='justify-items-center-safe'>
            <td className='p-4'>
                <input type='checkbox'></input>
            </td>
            <td>
                Paityn Culhane
            </td>
            <td>
                Recruiter
            </td>
            <td>
                troff@gmail.com
            </td>
            <td>
                +11234567890
            </td>
            <td>
                Email
            </td>
        </tr>
        <tr className='justify-items-center-safe'>
            <td className='p-4'>
                <input type='checkbox'></input>
            </td>
            <td>
                Paityn Culhane
            </td>
            <td>
                Recruiter
            </td>
            <td>
                troff@gmail.com
            </td>
            <td>
                +11234567890
            </td>
            <td>
                Email
            </td>
        </tr>
        <tr className='justify-items-center-safe'>
            <td className='p-4'>
                <input type='checkbox'></input>
            </td>
            <td>
                Paityn Culhane
            </td>
            <td>
                Recruiter
            </td>
            <td>
                troff@gmail.com
            </td>
            <td>
                +11234567890
            </td>
            <td>
                Email
            </td>
        </tr>
        
    </tbody>
  </table>
</div>
    <div className='flex justify-between mt-4'>
        <div>Showing 1 to 5 entries</div>
        <div className='flex gap-8'>
            <img src={greatarr}/>
            <p>1</p>
            <p>2</p>
            <p>3</p>
            <p>...</p>
            <p>5</p>
            <img src={smallarr}/>
        </div>
    </div>
      </div>
      
    </div>

    
    </>
  );
};

export default ManageUser;
