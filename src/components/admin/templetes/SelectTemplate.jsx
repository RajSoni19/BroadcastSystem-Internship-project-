import React from 'react';
import { useNavigate } from 'react-router-dom';

const SelectTemplate = () => {
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.value;
    if (value === 'whatsapp') {
      navigate('/admin/templates');
    } else if (value === 'email') {
      navigate('/admin/templates-email');
    }
  };

  return (
    <div className='font-Montserrat py-[32px]'>
      <div className="w-full h-10">
        <fieldset className='border-[1.5px] border-[#C4C4C4] w-[737px] h-10 px-3 rounded-lg text-[13px]'>
          <legend>Templ</legend>
          <select
            onChange={handleChange}
            className='outline-none w-full text-[#232323] text-[16px]'
            defaultValue=""
          >
            <option value="" disabled>Select a template</option>
            <option value="whatsapp">Whatsapp Template</option>
            <option value="email">Email Template</option>
          </select>
        </fieldset>
      </div>
    </div>
  );
};

export default SelectTemplate;
