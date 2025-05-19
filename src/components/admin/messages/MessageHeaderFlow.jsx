import React from "react";

const steps = [
  { title: "How to Send", subtitle: "Select platform to send message" },
  { title: "Whom to Send", subtitle: "Choose appropriate option" },
  { title: "What to Send", subtitle: "Write your message" },
];

const MessageHeaderFlow = () => {
  const currentStep = 0;
  return (
    <div className="flex w-full bg-white relative">
      {/*----------- Stepper with arrow/clip-path effect -------------*/}
      {steps.map((step, index) => (
        <div
          key={index}
          className={`relative flex-1 flex flex-col justify-center items-start min-w-[220px] bg-white transition-colors duration-200
            ${index === 0 ? "rounded-l-md" : ""}
            ${index === steps.length - 1 ? "rounded-r-md" : ""}
            ${index === currentStep ? "border border-blue-500 text-blue-600" : "border border-gray-300 text-gray-800"}
            py-3 px-6
            overflow-visible
          `}
          style={{
            marginLeft: index !== 0 ? '-18px' : 0,
            zIndex: 10 - index,
            clipPath:
              // Use clip-path to create arrow effect for all but last step
              index < steps.length - 1
                ? 'polygon(0 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 0 100%)'
                // For last step, left arrow
                : 'polygon(18px 0, 100% 0, 100% 100%, 18px 100%, 0 50%)',
          }}
        >
          {/*----------- Right arrow for all but last step -------------*/}
          {index < steps.length - 1 && (
            <span
              className="absolute right-0 top-0 h-full w-5 flex items-center pointer-events-none"
              style={{ zIndex: 20 }}
            >
              <span
                className={`block w-0 h-0 border-t-[24px] border-t-transparent border-b-[24px] border-b-transparent border-l-[18px] ${index === currentStep ? 'border-l-blue-500' : 'border-l-gray-300'}`}
              ></span>
            </span>
          )}
          {/*----------- Left arrow for last step -------------*/}
          {index === steps.length - 1 && (
            <span
              className="absolute left-0 top-0 h-full w-5 flex items-center pointer-events-none"
              style={{ zIndex: 20 }}
            >
              <span
                className={`block w-0 h-0 border-t-[24px] border-t-transparent border-b-[24px] border-b-transparent border-r-[18px] ${index === currentStep ? 'border-r-blue-500' : 'border-r-gray-300'}`}
              ></span>
            </span>
          )}
          {/*----------- Step Title and Subtitle -------------*/}
          <span className="text-sm font-medium leading-tight">{step.title}</span>
          <span className="text-xs text-gray-500 leading-tight">{step.subtitle}</span>
        </div>
      ))}
    </div>
  );
};

export default MessageHeaderFlow;
