import React from 'react'
import Title from './Title'
import assets from '../assets/assets'   

const OurWork = () => {

    const workData = [
      {
        title: "Mobile App Development",
        desc: "Description of Project 1",
        image: assets.work_mobile_app,
      },
      {
        title: "Web App Development",
        desc: "Description of Project 2",

        image: assets.work_dashboard_management,
      },
      {
        title: "Fitness App Development",
        desc: "Description of Project 3",
        image: assets.work_fitness_app,
      },


    ];
{
  ti
}
  return (
    <div id='our-work' className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-x-hidden text-gray-700 dark:text-white'>

        <Title title='Our latest work ' desc='We have worked with a diverse range of clients, delivering exceptional results and exceeding expectations.' />    

<div className='flex flex-wrap justify-center items-center gap-6 py-10'>
    
    {workData.map((work,index)=>(

        <div key={index} className='hover:scale-102 duration-500 transtion-all cursor-pointer'>
            <img src={work.image} className='w-full rounded-xl' alt="" />
            <h3 className='mt-3 mb-2 text-lg font-semibold'> {work.title}</h3>
            <p className='text-sm opacity-60 w-5/6'>{work.desc}</p>
            
        </div>
        


    )
    )}
    

</div>



    </div>
  )
}

export default OurWork
