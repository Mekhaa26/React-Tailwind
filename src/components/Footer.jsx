import React from 'react'
import { FaFacebookF, FaInstagram, FaLinkedin, FaRegCopyright } from "react-icons/fa";

function Footer() {
  return (
    <div className='py-4 flex justify-between items-center p-8'>
        <div>
            <h1 className='text-gray-500 text-xl'><FaRegCopyright /></h1>
        </div>
        <ul className='flex items-center gap-4'>
                    <li className='text-gray-500 bg-gray-800 rounded-full w-10 h-10 flex items-center justify-center text-xl md:hidden px-3 cursor-pointer transition-transform duration-300 hover:scale-115'><FaFacebookF /></li>
                    <li className='text-gray-500 bg-gray-800 rounded-full w-10 h-10 flex items-center justify-center text-xl md:hidden px-3 cursor-pointer transition-transform duration-300 hover:scale-115'><FaInstagram /></li>
                    <li className='text-gray-500 bg-gray-800 rounded-full w-10 h-10 flex items-center justify-center text-xl md:hidden px-3 cursor-pointer transition-transform duration-300 hover:scale-115'><FaLinkedin /></li>
        
                    <li className='hidden md:block text-gray-500 text-xl after:content-["/"] after:m-2 cursor-pointer transition-transform duration-300 hover:scale-115'>Facebook</li>
                    <li className='hidden md:block text-gray-500 text-xl after:content-["/"] after:m-2 cursor-pointer transition-transform duration-300 hover:scale-115'>Instagram</li>
                    <li className='hidden md:block text-gray-500 text-xl cursor-pointer transition-transform duration-300 hover:scale-115'>Linkidin</li>
        </ul>
    </div>
  )
}

export default Footer