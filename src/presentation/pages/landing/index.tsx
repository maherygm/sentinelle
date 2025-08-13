import React from 'react'

import { Outlet } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div className='bg-light-custom-background flex flex-col'>
	    <Outlet />
    </div>
  )
}

export default LandingPage