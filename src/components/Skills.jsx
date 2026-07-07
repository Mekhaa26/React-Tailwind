import React from 'react'
import Html from '../assets/HTML.avif'
import Css from '../assets/css.png'
import JavaScript from '../assets/javascript.webp'
import Reactjs from '../assets/react.png'
import Bootstrap from '../assets/bootstrap-stack.png'
import Tailwind from '../assets/Tailwind.webp'


function Skills() {
  return (
    <div className='py-8 flex flex-col justify-center items-center'>
        <div>
          <h1 className='text-gray-500 text-2xl font-bold'>My Skills</h1>
        </div>
        <div className='gap-2 md:gap-8 grid grid-cols-3 md:grid-cols-6'>
          <img src={Html} alt="" className='w-30 md:w-40  py-4'/>
          <img src={Css} alt="" className='w-30 md:w-40  py-4'/>
          <img src={JavaScript} alt="" className='w-30 md:w-40  py-4'/>
          <img src={Reactjs} alt="" className='w-30 md:w-40  py-4'/>
          <img src={Bootstrap} alt="" className='w-30 md:w-40  py-4'/>
          <img src={Tailwind} alt="" className='w-30 md:w-40  py-4'/>
        </div>
    </div>
  )
}

export default Skills