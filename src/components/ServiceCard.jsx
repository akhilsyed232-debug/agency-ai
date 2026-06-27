import React from "react";

const ServiceCard = ({ service, index }) => {

const [position , setPosition] = React.useState({ x: 0, y: 0 });
const [isHovered, setIsHovered] = React.useState(false);
const [visible, setVisible] = React.useState(false);    

const handleMouseMove = (e) => {


  return (
    <div className={`relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl border border-gray-200 dark:border-gray-600 shadow-2xl shadow-gray-100 dark:shadow-white/10' onMouseEnter={()=>setVisible(true)} onMouseLeave={()=>setVisible(false)} `}>
      <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-full mb-4" ${visible ? 'opacity-70' : 'opacity-50'} style={{top: position.y -150, left: position.x -150}}>
        <div className="w-8 h-8 bg-primary rounded-full">
          <div className="w-4 h-4 bg-white rounded-full m-auto mt-1"></div>
            <img
              src={service.icon}
              alt={service.title}
              className="w-full h-full object-contain p-2"
            />
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-primary/10 rounded-xl transition-opacity duration-300" style={{opacity: visible ? 1 : 0}}></div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              {service.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-500">
              {service.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
