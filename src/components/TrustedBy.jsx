import React from 'react'
import {company_logos} from '../assets/assets'


const TrustedBy = () => {
  return (
    <div className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-x-hidden text-gray-700 dark:text-white'>
<h3>
    Trusted by leading companies.   
</h3>
<div className='flex flex-wrap justify-center items-center gap-6 py-10'>
    
  {company_logos.map((akhil, index)=>(
<img key={index} src={akhil} alt='Company Logo' className='w-20 sm:w-20' />

  ))}  

</div>
 

    </div>
  )
}



export default TrustedBy
