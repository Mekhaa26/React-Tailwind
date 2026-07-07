import React from 'react'
import Image from '../assets/WhatsApp Image 2026-07-07 at 3.31.42 AM.jpeg';

function Product() {
  return (
    <div className='flex flex-col justify-center items-center py-8'>
        <div>
            <img src={Image} alt="My Photo" className='rounded-full w-40 h-40'/>
        </div>
        <div>
            <h1 className='text-gray-500 text-2xl font-bold py-4 '>My Name Is Mohamed Mokhtar</h1>
        </div>
        <h2 className='text-gray-500 text-sm px-8 font-semibold bg-gradient-to-r from-gray-400 via-gray-600 to-gray-800 bg-clip-text text-transparent'>I’m a passionate Front-End Developer with experience building modern, responsive, and user-friendly web applications. I specialize in HTML, CSS, JavaScript, React, Tailwind CSS, and Bootstrap, with a strong focus on writing clean, maintainable code and creating seamless user experiences. I’m always eager to learn new technologies, improve my skills, and build high-quality web applications.</h2>
    </div>
  )
}

export default Product