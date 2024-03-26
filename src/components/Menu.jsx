import React from 'react'
import { Link } from 'react-router-dom'

function Menu() {
  return (
    <nav className='flex justify-between items-center '>
        <Link to='/' >
          <img src="../images/logo.png" alt="Ready Players logo" className='h-6  m-4'/> 
        </Link>
        <div className='sm:flex m-4 hidden items-center'>
            <Link to='/' className='mx-3 my-0 text-white hover:text-turquoise '>Accueil</Link>
            <Link to='/reservations/' className='mx-3 my-0 text-white hover:text-turquoise '>Réservations</Link>
            <Link to='/competitions/' className='mx-3 my-0 text-white hover:text-turquoise '>Compétitions</Link>
            <Link to='/contacts/' className='mx-3 my-0 text-white hover:text-turquoise '>Contacts</Link>
            <Link to='/reservations/' className='mx-3 my-0 px-4 py-1 text-white bg-orange rounded'>
                <div>Réserver</div>
            </Link>

        </div>
        <div className='block sm:hidden m-4 border-2 border-solid border-primary-bg rounded hover:border-white'>
            <div className='w-8 h-1 bg-white mt-1.5 mx-1.5'></div>
            <div className='w-8 h-1 bg-white mt-1.5 mx-1.5'></div>
            <div className='w-8 h-1 bg-white my-1.5 mx-1.5'></div>
        </div>
    </nav>
  )
}

export default Menu