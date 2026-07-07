import React from 'react'
import { MdOutlineMessage } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";


function Header() {
  return (
    <div className='flex justify-between p-8 border-b-2 border-b-gray-500'>
        <div className='flex items-center gap-4'>
            <div className='bg-gray-800 p-5 rounded-full'>
                <MdOutlineMessage className='text-2xl text-gray-500' />
            </div>
            <span className='text-gray-500'>Get In Touch</span>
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

export default Header