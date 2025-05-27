import React from "react";
import CeoImage from "../../../assets/images/ceoImage.jpg";

const AboutUs = () => {
  return (
    <>
      <div className="w-full flex flex-col items-center justify-center">
        <div className="w-[calc(100%-240px)] flex flex-col justify-center gap-[39.73px] text-[#767676]">
          <div>
            <div className="w-[100px] border-[5px] text-tertiary">
              <hr />
            </div>
            <div className="font-Montserrat font-semibold text-5xl text-tertiary">
              <p>About Us</p>
            </div>
          </div>
          <div className="font-Montserrat font-normal text-2xl ">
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
          </div>
        </div>
        <div className="w-[calc(100%-200px)] flex justify-center items-center gap-[60px] pt-[80px] pb-[157px]">
          <div className="">
            <img className="rounded-full h-[320px] w-[320px]" src={CeoImage} alt="Ceo Image" />
          </div>
          <div>
            <p className="font-Montserrat font-semibold text-4xl text-[black]">
              Our CEO
            </p>
            <p className="font-Montserrat text-[#767676] font-normal text-2xl">
              Our CEO The president and CEO of the Param Group is Mumbai-native
              and IIT graduate Vipul Amin. His conviction that hard effort and
              blessings go hand in hand to achieve success has helped the
              business reach new heights of achievement. His ideas and views
              have molded Param consulting services. Under his leadership, the
              company has expanded its clientele and has gained a reputation for
              providing excellent services. His dedication and commitment to the
              business have been instrumental in its growth and success.
            </p>
          </div>
        </div>
        <div>
          <p>UChatGlobal</p>
          <p>
            UChatGlobal, the innovative software that makes it easy for users to
            reach out to more people in just a few clicks, was created by Param
            Consulting Inc., The software is a solution to the question of
            business communication. Read More
          </p>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
