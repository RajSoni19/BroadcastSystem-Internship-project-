import React from "react";
import CeoImage from "../../../assets/images/ceoImage.jpg";
import AboutUsBg from "../../../assets/icons/aboutUsBg.svg";

const AboutUs = () => {
  return (
    <>
      <div className="w-full flex flex-col items-center justify-center">
        <div className="w-[calc(100%-240px)] flex flex-col justify-center gap-[39.73px] text-[#767676]">
          <div>
            <div className="1600:w-[100px] 1600:border-[5px] 320:w-[50px] 320:border-[3px] text-tertiary">
              <hr />
            </div>
            <div className="font-Montserrat 1600:font-ml 1600:text-5xl laptop:text-[clamp(24px,3vw,48px)] 320:text-[clamp(20px,3vw,24px)] laptop:font-bold 320:font-bold text-tertiary">
              <p>About Us</p>
            </div>
          </div>
          <div className="font-Montserrat 1600:font-normal 1600:text-2xl laptop:text-[clamp(16px,1.6vw,24px)] 320:text-[clamp(16px,1.6vw,18px)] laptop:font-normal 320:font-normal ">
            <p>
              Our company is based in Iselin, New Jersey and since its
              establishment, in the year 2001, we as a company have strived to
              deliver IT solutions that make your life easier. Additionally, we
              have always worked hard to develop the education of the IT
              industry, which provides businesses with highly skilled workers.
              Our goal is to use cutting-edge technology to develop goods and
              services of the highest caliber. We work hard to be a highly
              productive, dynamic, and enthusiastic group that can adapt quickly
              to the changing IT industry. We strive to offer a blend of
              expertise, skill, and teamwork as a top provider of technological
              solutions—a combination we take great satisfaction in maintaining.
            </p>
            <br />
            <p>
              Our goal is to retain a unit business attitude, which is crucial
              for offering our clients high-quality services, regardless of how
              big our firm gets. We believe that by maintaining our unit
              business attitude, we can ensure that each client receives
              personalized attention and tailored solutions. This approach has
              helped us build long-term relationships with our clients and
              establish ourselves as a trusted partner in the industry. We
              believe that our success is not only measured by the quality of
              our services but also by the relationships we build with our
              clients. That's why we are committed to providing personalized
              attention and support to each of our clients, ensuring their
              satisfaction and loyalty.
            </p>
            <p className="1600:hidden font-Montserrat text-tertiary 320:text-[clamp(16px,1.6vw,18px)]">
              Read More
            </p>
          </div>
        </div>
        <div className="w-[calc(100%-200px)] flex items-center gap-[60px] pt-[80px] ">
          {/* <div className=""> */}
          <img
            className="1600:rounded-full 1600:h-[320px] 1600:w-[320px] 320:w-[164px] 320:h-[178px]"
            src={CeoImage}
            alt="Ceo Image"
          />
          {/* <img src={AboutUsBg} alt="bg image" /> */}
          {/* </div> */}

          <div className="">
            <p className="laptop:hidden font-Montserrat text-[#232323] font-medium text-xl ">
              Mr. Vipul Amin
            </p>
            <p className="laptop:hidden font-Montserrat 320:text-base 320:font-ml text-[#37474F] ">
              CEO
            </p>
            <p className="font-Montserrat laptop:hidden 320:hidden 1600:font-ml 1600:text-3xl laptop:text-[clamp(20px,1.6vw,30px)] laptop:font-ml text-[black]">
              Our CEO
            </p>
            <p className="font-Montserrat text-[#767676] 1600:font-normal laptop:font-normal laptop:text-[clamp(16px,1.6vw,24px)] 320:text-[clamp(16px,1.6vw,18px)] 1600:text-2xl">
              The president and CEO of the Param Group is Mumbai-native and IIT
              graduate Vipul Amin. His conviction that hard effort and blessings
              go hand in hand to achieve success has helped the business reach
              new heights of achievement. His ideas and views have molded Param
              consulting services. Under his leadership, the company has
              expanded its clientele and has gained a reputation for providing
              excellent services. His dedication and commitment to the business
              have been instrumental in its growth and success.
            </p>
            <p className="1600:hidden font-Montserrat text-tertiary 320:text-[clamp(16px,1.6vw,18px)]">
              Read More
            </p>
          </div>
        </div>
        <div className="w-[calc(100%-200px)] flex flex-col justify-center font-Montserrat gap-[16px] mt-[32px] text-[#767676]">
          <p className="laptop:text-xl 320:text-[clamp(18px,1.6vw,20px)] laptop:font-ml 320:font-normal 320:text-lg 1600:hidden font-Montserrat text-tertiary ">
            UChatGlobal
          </p>
          <p className="laptop:font-normal 320:font-medium laptop:text-base 320:text-[clamp(16px,1.6vw,18px)] 1600:hidden">
            UChatGlobal, the innovative software that makes it easy for users to
            reach out to more people in just a few clicks, was created by Param
            Consulting Inc., The software is a solution to the question of
            business communication.
          </p>
          <p className="1600:hidden font-Montserrat text-tertiary 320:text-[clamp(16px,1.6vw,18px)]">
            Read More
          </p>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
