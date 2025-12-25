import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-slate-800 text-white'>
      <div className='mycontainer flex justify-between items-center px-4 py-5 h-14'>

        <div className="logo font-bold text-white text-2xl mx-4">
          <span className='text-green-500'>&lt; Pass</span>
          <span> the</span>
          <span className='text-green-500'> Secret&gt;</span>
        </div>
        <button  className='ring-green-200 ring-1 text-[12px] text-center rounded-full cursor-pointer justify-center flex items-center bg-slate-900 px-2 py-1 mr-4'>
          <img width={33} className='' src="/icons/wired-outline-2572-logo-github-hover-pinch.png" alt="github logo" />
          GitHub
        </button>
      </div>
    </div>
  )
}

export default Navbar
