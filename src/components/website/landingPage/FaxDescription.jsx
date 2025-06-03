import React from 'react'

const FaxDescription = () => {
  return (
    <>
      <div className="flex flex-col 1750:gap-[40px] 1650:gap-[35px] 1550:gap-[30px] 1450:gap-[25px] 1350:gap-[20px] 1250:gap-[15px] laptop:gap-[10px]">
        <p className="text-blue text-4xl font-Montserrat font-bold text-[clamp(24px,2vw,36px)]">
          Fax
        </p>
        <div className="pl-[24px]">
          <ul class="list-disc font-Montserrat text-2xl font-normal text-grey-font leading-[50px] text-[clamp(18px,1.5vw,24px)]">
            <li>
              Send your important documents and images to anyone on hardcopy
              securely.
            </li>
            <li>It makes handling records more accessible.</li>
            <li>
              With fax marketing, you can send many promotional messages to
              specific targeted market and promote your products and services.
            </li>
            <li>
              Faxing has a higher level of speed to send information in seconds.
            </li>
            <li>
              You can dispatch faxes much easier with our easy-to-use fax
              service.
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default FaxDescription
