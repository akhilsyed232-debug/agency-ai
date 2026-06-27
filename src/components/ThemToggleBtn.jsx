import React from 'react'

const ThemToggleBtn = ({ theme, setTheme }) => {


    
  return (
    <>
<button>
    {theme === 'dark' ? (
        <img src={assets.sun_icon} alt='' className='size-8.5 border border-grey-500 rounded-full' onClick={() => setTheme('light')} />
    ) : (
        <img src={assets.moon_icon} alt='' className='size-8.5 border border-grey-500 rounded-full' onClick={() => setTheme('dark')} />
    )}
</button>

    </>
   

   

   
  )
}

export default ThemToggleBtn
