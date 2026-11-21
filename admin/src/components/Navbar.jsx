import React from 'react'
import { assets } from '../assets/assets'

const Navbar = ({ setToken }) => {
  return (
    <div className="flex items-center justify-between px-[4%] py-2">
        <img className="w-[max(10%,80px)]" src={assets.logo} alt="Logo" />
        <button onClick={() => setToken('')} className="rounded-full bg-gray-600 px-5 py-2 text-xs text-white sm:px-7 sm:text-sm">Logout</button>
      
    </div>
  )
}

export default Navbar