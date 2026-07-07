import React from 'react'

function Contact() {
  return (
    <div className='py-8 flex flex-col justify-center items-center border-b-2 border-b-gray-500'>
        <div className='py-4'>
            <h1 className='text-gray-500 text-2xl font-bold py-1 border-b-1'>Contact Info</h1>
        </div>

        <div >
            <h2 className='text-gray-500 text-xl '>Email : <span className='text-md'>mohamed.mokhtar8077@gmail.com</span></h2>
            <h2 className='text-gray-500 text-xl '>Phone : 01006227755</h2>
        </div>

    </div>
  )
}

export default Contact