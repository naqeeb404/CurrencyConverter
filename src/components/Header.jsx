import React, { useEffect, useState } from 'react'
import useDateTime from '../hooks/useDateTime'

const Header = () => {

  const {date, time} = useDateTime();
 
  




  return (
    <>
    <div className='w-full px-[30px] py-[10px] flex flex-row justify-between bg-[#fafafa34]'>
        
        <div>
            <h1 className='text-amber-100 font-bold'>CURRENCY CONVERTER</h1>
        </div>

        <div>

            <p className='text-amber-50'>{date} | {time}</p>

        </div>
    </div>
    </>
  )
}

export default Header
