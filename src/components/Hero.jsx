import React from 'react'
import assets from '../assets/assets'

const Hero = () => {
  return (
<div id='hero' className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-x-hidden text-gray-700 dark:text-white'>

    <div className='inline-flex  items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full'>
        <img className='w-20' src={assets.group_profile} alt="" />
        <p className='text-xs font-medium'>Trusted by 10k+ people</p>
    </div>

    <div className='text-4xl font-bold sm:text-5xl md:text-6xl xl:text-[84px]  leading-[1.1] max-w-4xl'>
       <h1>Turing imagination into <span className='bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text font-bold'>
          digital </span>imapact.</h1>
        <p className='text-2xl font-normal text-gray-500 dark:text-gray-500 text-sm sm:text-base'>We are a team of passionate designers and developers who create beautiful and functional digital products.</p>
    </div>

   <div>
     <img src={assets.hero_img} className='w-full max-w-6xl' alt='Hero Image' />  
    </div>   

    </div> 
    
  )
}

export default Hero
