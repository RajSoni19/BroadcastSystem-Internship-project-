

const AddWhatsAppTemplate = ({ onClose }) => {
  return (
    <>
      <div className="font-Montserrat ">
        <div className="space-y-4">
          <div>
            {/* ------------------------------------------------Select Template Type---------------------------------------------------------- */}
            <label className="block text-sm text-gray-700 text-[20px]">
              Template Type
            </label>
            <div className="flex space-x-[16px] mt-2 text-[18px]">
              {["Text", "Image", "Video", "Document"].map((type, index) => (
                <label key={index} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="templateType"
                    className="form-radio text-blue-600"
                    defaultChecked={type === "Video"}
                  />
                  <span className="text-gray-600">{type} Template</span>
                </label>
              ))}
            </div>
          </div>
          <div className="">
            {/* -------------------------------------------------------------Template Name----------------------------------------------------------------------- */}

            <fieldset className="border-[1.5px] border-[#C4C4C4] rounded-lg p-2 text-[13px]">
              <legend className="px-2 text-gray-700 ">Template Name</legend>
              <input
                type="text"
                placeholder="Name"
                className="w-full p-2 border border-white rounded-md focus:outline-none "
              />
            </fieldset>
          </div>

          {/* ----------------------------------------------------------------Template Text ----------------------------------------------------------------------- */}

          <div className="">
            <fieldset className="border-[1.5px] border-[#C4C4C4] rounded-lg p-2 outline-none ">
              <legend className="text-[13px] px-2 ">
                Approved Template Text
              </legend>
              <textarea
                placeholder="Write template content"
                className="w-full h-[150px] p-2 border border-white rounded-md resize-none focus:outline-none "
              />
            </fieldset>
          </div>

          {/* -----------------------------------------------------------------------Add Template Button---------------------------------------------------------------------------------- */}
          <div className="flex justify-end space-x-4  mt-6 pt-4">
            <button className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700">
              Add Template
            </button>
            <button
              onClick={onClose}
              className="border border-blue-600 text-blue-600 rounded px-4 py-2 hover:bg-blue-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
      <div className="">
        <fieldset className="border-[1.5px] border-[#C4C4C4] rounded-lg p-2 text-[13px] ">
          <legend className="px-2 text-gray-700">Template Name</legend>
          <input
            type="text"
            placeholder="Name"
            className="w-full p-2 border border-white rounded-md "
          />
        </fieldset>
      </div>

      <div className="">
        <fieldset className="border-[1.5px] border-[#C4C4C4] rounded-lg p-2">
          <legend className="text-[13px] px-2">Approved Template Text</legend>
          <textarea
            placeholder="Write template content"
            className="w-full h-[150px] p-2 border border-white rounded-md resize-none "
          />
        </fieldset>
      </div>

      <div className="flex justify-end space-x-4  mt-6 pt-4">
        <button className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700">
          Add Template
        </button>
        <button
          onClick={onClose}
          className="border border-blue-600 text-blue-600 rounded px-4 py-2 hover:bg-blue-50"
        >
          Cancel
        </button>
      </div>
    </> 
  );
};

export default AddWhatsAppTemplate;
