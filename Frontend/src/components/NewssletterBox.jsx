import React from 'react'

const NewssletterBox = () => {
    const onSubmitH = (event)=>{
        event.preventDefault();
    }
  return (
    <div className='text-center'>
        <p className='text-2xl font-medium text-gray-800'>Subscribe now</p>
        <p className='text-gray-400 mt-3'>dummy text</p>
        <form onSubmit={onSubmitH} className='w-full sm:w-1/2 mx-auto my-6 flex items-center gap-3 border pl-3'>
            <input className='w-full sm:flex-1 outline-none' type='email' placeholder='Enter your email' required/>
            <button type='submit' className='bg-black text-white px-6 py-2 mt-4 sm:mt-0 sm:ml-4 rounded-sm'>Subscribe</button>
        </form>
    </div>
  )
}

export default NewssletterBox
