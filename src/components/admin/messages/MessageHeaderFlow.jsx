import React from "react";

const MessageHeaderFlow = ({
  Howsend,
  Whomsend,
  howColor = "bg-liteblue text-blue border-liteblue",
  whomColor = "bg-white text-black border-dgrey",
  whatColor = "bg-white text-black border-dgrey",
  Arrow1bg = "border-l-liteblue",
  Arrow2bg = "border-l-white",
  Arrow3bg = "border-l-white"
}) => {
  return (
    <div className="flex justify-center gap-1.5 mt-1 px-6 pt-1">

      {/* --- Step 1: How to Send --- */}
      <div className={`relative min-w-[320px] min-h-[50px] rounded-md p-1 px-4 border ${howColor}`}>
        {/* --- Step Title and Description --- */}
        <p className="text-sm font-medium ml-1 mt-1">How to Send</p>
        <p className="text-xs ml-1">
          Select platform to send message:
          <label htmlFor="channel" className="ml-2">{Howsend}</label>
        </p>

        {/* --- Arrow to Next Step --- */}
        <div className={`absolute -top-1 -right-4 w-0 h-0 border-t-[26px] border-b-[31px] border-l-[17px] border-t-transparent border-b-transparent ${Arrow1bg} drop-shadow-sm`}></div>
      </div>

      {/* --- Step 2: Whom to Send --- */}
      <div className={`relative min-w-[300px] min-h-[50px] rounded-md p-1 px-6 ml-4 border-y border-r ${whomColor}`}>
        {/* --- Left Arrow from Previous Step --- */}
        <div className={`absolute -top-1 left-0 w-0 h-0 border-t-[27px] border-b-[28px] border-l-[14px] border-t-transparent border-b-transparent ${Arrow2bg} drop-shadow-sm`}></div>

        {/* --- Step Title and Description --- */}
        <p className="text-sm font-medium ml-1 mt-1">Whom to Send</p>
        <p className="text-xs ml-1">
          Choose appropriate option:
          <label htmlFor="channel" className="ml-2">{Whomsend}</label>
        </p>

        {/* --- Arrow to Next Step --- */}
        <div className={`absolute -top-1 -right-4 w-0 h-0 border-t-[26px] border-b-[31px] border-l-[17px] border-t-transparent border-b-transparent ${Arrow2bg} drop-shadow-sm`}></div>
      </div>

      {/* --- Step 3: What to Send --- */}
      <div className={`relative min-w-[300px] min-h-[50px] rounded-md p-1 px-6 ml-4 mr-auto border-y border-r border shadow-sm ${whatColor}`}>
        {/* --- Left Arrow from Previous Step --- */}
        <div className={`absolute -top-1 left-0 w-0 h-0 border-t-[27px] border-b-[28px] border-l-[14px] border-t-transparent border-b-transparent ${Arrow3bg} drop-shadow-sm`}></div>

        {/* --- Step Title and Instruction --- */}
        <p className="text-sm font-medium ml-1 mt-1">What to Send</p>
        <p className="text-xs ml-1">Write your message</p>
      </div>

    </div>
  );
};

export default MessageHeaderFlow;
