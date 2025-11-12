// import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen ">
        <h1 className="app-heading-1 italic">404</h1>
        <h1 className="app-heading-3">Page Not Found</h1>
        <Link to="/" className="app-link"><i className='pi pi-arrow-left'></i> Back to Home</Link>
    </div>
  )
}

export default NotFound