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
    <div className="hidden sm:flex justify-center gap-4 mt-2 pt-2 font-[Montserrat]">

      {/*--------------------------------------Step 1: How to Send------------------------------------------*/}
      <div className={`relative w-[min(30vw,493px)] min-h-[54px] p-2 pr-6 rounded-md border border-r-transparent ${howColor}`}>
        <p className="text-sm font-medium ml-6 mt-[3px]">How to Send</p>
        <p className="text-xs font-normal ml-6 truncate">
          Select platform to send message:
          <span className="ml-2 font-medium">{Howsend}</span>
        </p>
        <div className={`absolute top-0 -right-4 w-0 h-0 border-t-[28px] border-b-[28px] border-l-[17px] border-t-transparent border-b-transparent ${Arrow1bg} drop-shadow-[1px_0_0_#456AB3] `}></div>
      </div>

      {/*--------------------------------------Step 2: Whom to Send------------------------------------------*/}
      <div className={`relative w-[min(30vw,493px)] min-h-[54px] p-2 rounded-md border-y border-r ${whomColor}`}>
        <div className={`absolute top-0 left-0 w-0 h-0 border-t-[28px] border-b-[28px] border-l-[17px] border-t-transparent border-b-transparent ${Arrow3bg} drop-shadow-[1px_0_0_#C4C4C4]`}></div>
        <p className="text-sm font-medium ml-8 mt-[3px]">Whom to Send</p>
        <p className="text-xs font-normal ml-8 truncate">
          Choose appropriate option:
          <span className="ml-2 font-medium">{Whomsend}</span>
        </p>
        <div className={`absolute top-0 -right-4 w-0 h-0 border-t-[28px] border-b-[28px] border-l-[17px] border-t-transparent border-b-transparent ${Arrow2bg} drop-shadow-[1px_0_0_#C4C4C4]`}></div>
      </div>

      {/*--------------------------------------Step 3: What to Send------------------------------------------*/}
      <div className={`relative w-[min(30vw,493px)] min-h-[54px] p-2 rounded-md border-y border-r shadow-sm ${whatColor}`}>
        <div className={`absolute top-0 left-0 w-0 h-0 border-t-[28px] border-b-[28px] border-l-[17px] border-t-transparent border-b-transparent ${Arrow3bg} drop-shadow-[1px_0_0_#C4C4C4]`}></div>
        <p className="text-sm font-medium ml-8 mt-[3px]">What to Send</p>
        <p className="text-xs font-normal ml-8 truncate">Write your message</p>
      </div>

    </div>
  );
};

export default MessageHeaderFlow;
