import React from 'react';

const steps = ["How to Send", "Whom to Send", "What to Send"];

/*---Mobile Stepper component for message flow, only visible on mobile screens---*/
const MobileHeaderFlow = ({ activeStep = 0, subtitles = [] }) => {
  return (
    <div className="flex justify-center items-start w-full px-4 py-2 sm:hidden font-Montserrat gap-x-8">
      {steps.map((label, index) => (
        <div key={index} className="flex flex-col items-center relative min-w-[80px]">
          
          {/*---Connecting line between steps---*/}
          {index !== steps.length - 1 && (
            <div
              className={`absolute top-[7px] left-[55%] w-[100px] h-0.5 z-0 
                ${index < activeStep ? 'bg-blue' : 'bg-litegray'}
              `}
            ></div>
          )}

          {/*---Step circle indicator---*/}
          <div
            className={`z-10 h-[16px] w-[16px] rounded-full flex items-center justify-center border-1 
              ${
                index < activeStep
                  ? 'bg-blue border-blue text-white'
                  : index === activeStep
                  ? 'bg-white border-[5px] border-blue'
                  : 'bg-litegray border-litegray'
              }
            `}
          >
            {index < activeStep && (
              <span className="text-xs text-white font-bold">✓</span>
            )}
          </div>

          <div className="flex flex-col items-center">
            {/*---Step title---*/}
            <span
              className={`mt-2 text-sm text-center whitespace-nowrap
                ${index === activeStep ? 'text-blue font-medium' : 'text-grey-font'}
              `}
            >
              {label}
            </span>

            {/*---Step subtitle---*/}
            {subtitles[index] && (
              <span className="text-sm text-blue font-medium text-center mt-0.5">
                {subtitles[index]}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MobileHeaderFlow;
