import React from "react";

/*--------------------------------------MessageHeaderFlow component for showing message steps------------------------------------------*/
const MessageHeaderFlow = ({
  Howsend,
  Whomsend,
  howColor = "bg-liteblue text-blue border-liteblue",
  whomColor = "bg-white text-black border-dgrey",
  whatColor = "bg-white text-black border-dgrey",
  Arrow1bg = "border-l-liteblue ",
  Arrow2bg = "border-l-white",
  Arrow3bg = "border-l-white"
}) => {
  return (
    <div className="hidden md:flex sm:flex justify-center gap-1.5 mt-1  pt-1 font-Montserrat">
      
      {/*--------------------------------------Step 1: How to Send------------------------------------------*/}
      <div className={`relative laptop:w-[498px] tablet:w-[294px]  laptop:h-[56px] rounded-l-md p-1 px-5  border ${howColor} border-r-transparent`}>
        <p className="text-sm font-medium mt-1">How to Send</p>
        <p className="text-xs ">
          Select platform to send message:
          <label htmlFor="channel" className="ml-2">{Howsend}</label>
        </p>
        <div className={`absolute -top-[2.0px] -right-4 w-0 h-0 border-t-[27.5px] border-b-[30.5px] border-l-[16px] border-t-transparent border-b-transparent ${Arrow1bg}  `}></div>
      </div>

      {/*--------------------------------------Step 2: Whom to Send------------------------------------------*/}
      <div className={`relative  laptop:w-[498px] tablet:w-[294px] laptop:h-[56px] rounded-md p-1 ml-3 border-y border-r ${whomColor}`}>
        <div className={`absolute -top-1 left-0 w-0 h-0 border-t-[29px]  border-b-[30.5px] border-l-[20px]  border-t-transparent border-b-transparent ${Arrow3bg} `}></div>
        <p className="text-sm font-medium ml-8  mt-1">Whom to Send</p>
        <p className="text-xs ml-8 ">
          Choose appropriate option:
          <label htmlFor="channel" className="ml-2">{Whomsend}</label>
        </p>
        <div className={`absolute -top-[2.0px] -right-3.5 w-0 h-0 border-t-[27.5px] border-b-[30.5px] border-l-[16px] border-t-transparent border-b-transparent ${Arrow2bg} drop-shadow-sm`}></div>
      </div>

      {/*--------------------------------------Step 3: What to Send------------------------------------------*/}
      <div className={`relative laptop:w-[498px] tablet:w-[294px] laptop:h-[56px] rounded-md p-1 ml-3 mr-auto border-y border-r border shadow-sm ${whatColor}`}>
        <div className={`absolute -top-1 left-[-0.1px] w-0 h-0 border-t-[29px]  border-b-[30.5px] border-l-[20px]  border-t-transparent border-b-transparent ${Arrow3bg} drop-shadow-sm`}></div>
        <p className="text-sm font-medium ml-8 mt-1">What to Send</p>
        <p className="text-xs ml-8">Write your message</p>
      </div>

    </div>
  );
};

export default MessageHeaderFlow;
