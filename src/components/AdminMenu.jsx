import { supabase } from '@supabase/auth-ui-shared'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function AdminMenu(props) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className='flex justify-between items-center '>
        <Link to='/' >
          <img src="../../images/logo.png" alt="Ready Players logo" className='h-6  m-4'/> 
        </Link>
        <div className='sm:flex m-4 hidden items-center'>
            <Link to='/' className='mx-3 my-0 text-white hover:text-turquoise '>Accueil</Link>
            <Link to='/reservations/' className='mx-3 my-0 text-white hover:text-turquoise '>Réservations</Link>
            <Link to='/competitions/' className='mx-3 my-0 text-white hover:text-turquoise '>Compétitions</Link>
            <Link to='/contacts/' className='mx-3 my-0 text-white hover:text-turquoise '>Contacts</Link>
            <div className='mx-3 my-0 px-4 py-1 text-white bg-orange rounded hover:opacity-70 cursor-pointer' onClick={props.signOut}>
                <div>Se deconnecter</div>
            </div>

        </div>
        <div className='block sm:hidden m-4 border-2 border-solid border-primary-bg rounded hover:border-white cursor-pointer' onClick={() => setIsOpen(true)}>
            <div className='w-8 h-1 bg-white mt-1.5 mx-1.5'></div>
            <div className='w-8 h-1 bg-white mt-1.5 mx-1.5'></div>
            <div className='w-8 h-1 bg-white my-1.5 mx-1.5'></div>
        </div>
        <div className={`absolute pl-5  pt-8 sm:hidden top-0 right-0 w-[50%] bg-secondary-bg h-[100vh] shadow-xl z-50 ${isOpen ? 'block' : 'hidden'}`} >
            <img src="../../images/icons/close.png" alt="icone de fermeture" className='absolute top-4 right-4 h-4 opacity-80 hover:opacity-100 cursor-pointer z-80 ' onClick={() => setIsOpen(false)} />

            <Link to='/' className='mx-3 my-5 text-white hover:text-turquoise block'>Accueil</Link>
            <Link to='/reservations/' className='mx-3 my-5 text-white hover:text-turquoise block'>Réservations</Link>
            <Link to='/competitions/' className='mx-3 my-5 text-white hover:text-turquoise block'>Compétitions</Link>
            <Link to='/contacts/' className='mx-3 my-5 text-white hover:text-turquoise block'>Contacts</Link>
            <div className='hover:opacity-70 cursor-pointer'>
              <div  className='mx-3 my-5  py-1 text-orange ' onClick={props.signOut}>
                  Se deconnecter
              </div>
            </div>

        </div>
    </nav>
  )
}

export default AdminMenu