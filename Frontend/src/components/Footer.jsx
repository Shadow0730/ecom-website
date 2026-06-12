import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_3fr_3fr] gap-14 my-10 mt-40 text-sm'>
        <div>
            <img src={assets.logo} alt='logo' className='w-36 mb-5'/>
            <p className='w-full md:w-2/3 text-gray-600'>
                dummy text
            </p>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>COMPANNY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li className='cursor-pointer hover:text-gray-800'>Home</li>
                <li className='cursor-pointer hover:text-gray-800'>Collections</li>
                <li className='cursor-pointer hover:text-gray-800'>About</li>
                <li className='cursor-pointer hover:text-gray-800'>Contact</li>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>CONTACT US</p>
            <p className='text-gray-600'>dummy text</p>
        </div>

      </div>
      <div>
        <hr/>
        <p className='py-5 text-sm text-center'>Copyright © 2023 Your Company Name. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer
