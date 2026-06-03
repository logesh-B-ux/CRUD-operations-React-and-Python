import React from 'react'
import {Link} from 'react-router-dom';

function Navbar() {
  return (
    <nav className='navbar'>
        <Link to='/' className='nav'>User</Link>
        <Link to='/department' className='nav'>Department</Link>
        <Link to='/category' className='nav'>Category</Link>
        <Link to='/osmaster' className='nav'>OS Master</Link>
        <Link to='/asset' className='nav'>Asset Master</Link>
    </nav>
  )
}

export default Navbar