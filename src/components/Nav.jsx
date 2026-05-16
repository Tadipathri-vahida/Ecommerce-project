import React from 'react'
import { Link } from 'react-router-dom'
const Nav = () => {
  return (
    <>
    <div className='x'> 
        <h1>Cartify</h1>
        <div className='y'>
            <Link to={"/"}><h2 className='h'>HOME</h2></Link>
            <Link to={"/products"}><h2 className='p'>PRODUCTS</h2></Link>
            <Link to={"/cart"}><h2 className='o'>ORDERS</h2></Link>
        </div>  
    </div>        
    </>
  )
}

export default Nav