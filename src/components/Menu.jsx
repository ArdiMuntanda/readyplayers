import React from 'react'
import { Link } from 'react-router-dom'

function Menu() {
  return (
    <nav className='flex justify-between '>
        <img src="../images/logo.png" alt="Ready Players logo" className='h-6  m-4'/>
        <div className='sm:flex m-4 hidden'>
            <Link to='/' className='mx-3 my-0 text-white hover:text-turquoise '>Accueil</Link>
            <Link to='/reservations/' className='mx-3 my-0 text-white hover:text-turquoise '>Réservations</Link>
            <Link to='/competitions/' className='mx-3 my-0 text-white hover:text-turquoise '>Compétitions</Link>
            <Link to='/contacts/' className='mx-3 my-0 text-white hover:text-turquoise '>Contacts</Link>
            <Link to='/reservations/' className='mx-3 my-0'>
                <div>Réserver</div>
            </Link>

        </div>
    </nav>
  )
}

export default Menu