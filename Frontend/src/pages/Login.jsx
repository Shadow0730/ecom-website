import React from 'react'
import { useState } from 'react';

const Login = () => {
  const [currentState, setcurrentState] = useState('signup');
  const onSubmitH = async (e) => {
    e.preventDefault();
  }

  return (
    <form onSubmit={onSubmitH} className="felx flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-700" >
      <div className="inline-flex gap-2 items-center mb-2 mt-10">
        <p className="text-3xl prata-regular">{currentState === 'signup' ? 'Sign Up' : 'Login'}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800"></hr>
      </div>
      {currentState === 'Login' ? '' : <input type="text" placeholder="Name" className="w-full px-3 py-2 border border-gray-800" required/>}
      <input type="email" placeholder="Email" className="w-full px-3 py-2 border border-gray-800" required/>
      <input type="password" placeholder="Password" className="w-full px-3 py-2 border border-gray-800" required/>
      <div className="w-full flex justify-between text-sm mt-[8px]">
        <p className="cursor-pointer">Forgot your password?</p>
        {
          currentState === 'Login' ?
            <p className="cursor-pointer" onClick={() => setcurrentState('signup')}>Don't have an account? Sign up</p>
            :
            <p className="cursor-pointer" onClick={() => setcurrentState('Login')}>Already have an account? Login</p>
        }
      </div>
      <button className='bg-black text-white font-light px-8 py-2 mt-4'>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>
    </form>
  )
}

export default Login