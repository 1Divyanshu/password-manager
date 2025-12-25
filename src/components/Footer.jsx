import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-800 text-white flex flex-col justify-center items-center bottom-0 w-full'>
            <div className="flex w-full justify-center items-center">
                <div className="logo font-bold text-white md:text-2xl md:mx-4 mr-2 md:w-55">
                    <span className='text-green-500'>&lt; Pass</span>
                    <span> the</span>
                    <span className='text-green-500'> Secret&gt;</span>
                </div>
                <div className='flex md:w-fit text-white md:text text-[12px] items-center justify-center'>
                    Created by Divyanshu in <img width={23} src="/icons/wired-lineal-3005-searching-love-hover-pinch.png" alt="" /> for Love
                </div>
            </div>
            <div className='text-[12px] mt-1'>
                <a href="https://www.flaticon.com/free-animated-icons/document" title="document animated icons">Document animated icons created by Freepik - Flaticon</a>
            </div>

        </div>
    )
}

export default Footer
