import React from "react";
import assets from "../assets/assets";
import Title from "./Title";

const Services = () => {
  const servicesData = [
    {
      title: "AI-Powered Solutions",
      description:
        "Harness the power of artificial intelligence to automate processes, gain insights, and enhance decision-making across various business functions.",
      icon: assets.ads_icon,
    },
    {
      title: "Custom Software Development",
      description:
        "Tailored software solutions designed to meet your unique business requirements, ensuring scalability, efficiency, and innovation.",
      icon: assets.marketing_icon,
    },
    {
      title: "Data Analytics & Insights",
      description:
        "Transform raw data into actionable insights with advanced analytics, helping you make informed decisions and drive business growth.",
      icon: assets.social_icon,
    },
    {
      title: "Digital Marketing Strategies",
      description:
        "Comprehensive digital marketing services, including SEO, social media marketing, and content strategy, to boost your online presence and engagement.",
      icon: assets.content_icon,
    },
  ];

  return (
    <div
      id="services"
      className="flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-x-hidden text-gray-700 dark:text-white"
    >
      <Title
        title="How can we help?"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
      />

      <div>
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="bg-white/50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={service.icon}
              alt={service.title}
              className="w-16 h-16 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              {service.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-500">
              {service.description}
            </p>
          </div>    
        ))}
      </div>

{/* 

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-10">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="bg-white/50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={service.icon}
              alt={service.title}
              className="w-16 h-16 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              {service.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-500">
              {service.description}
            </p>
          </div>
        ))}
      </div>
*/}

    </div>
  );
};

export default Services;
