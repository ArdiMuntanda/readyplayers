import React, { useState } from 'react'
import Menu from '../components/Menu'
import { Link, useParams } from 'react-router-dom';

function Admin() {
  const [isActive, setIsActive] = useState("");
   const {option} = useParams(); 
  return (
    <>
      <header className='bg-secondary-bg'>
        <Menu />
      </header>
      <h1 className='text-white text-center my-5 font-bold text-2xl'>Tableau de board</h1>
      <nav className='flex m-4 text-white w-[100%] items-center justify-around'>
        <Link to='/RP-admin/Reservations/' className={`rounded py-2 px-4 ${option == 'Reservations' ? 'bg-orange' : 'bg-secondary-bg'}`} >Reservations</Link >
        <Link to='/RP-admin/Competitions/' className={`rounded py-2 px-4 ${option == 'Competitons' ? 'bg-orange' : 'bg-secondary-bg'}`} >Competitions</Link >
        <Link to='/RP-admin/Clients/' className={`rounded py-2 px-4 ${option == 'Clients' ? 'bg-orange' : 'bg-secondary-bg'}`} >Clients</Link >
        <Link to='/RP-admin/Classements/' className={`rounded py-2 px-4 ${option == 'Classements' ? 'bg-orange' : 'bg-secondary-bg'}`} >Classements</Link >
        <Link to='/RP-admin/Games/' className={`rounded py-2 px-4 ${option == 'Games' ? 'bg-orange' : 'bg-secondary-bg'}`} >Games & Consoles</Link >
      </nav>
      <article className='p-5 bg-secondary-bg'>
        {option == 'Reservations' && 
          <>
            <header className='m-auto text-center'>
              <input type="search" name="search" id="" placeholder='username ou numéro de téléphone' className='bg-primary-bg p-2 rounded my-2 w-[50%] text-center'/>
              <button  className='bg-turquoise my-5 py-1 px-3 rounded cursor-pointer text-white mx-4'>Chercher</button>
              </header> 
            <article>
              </article>         
          </>
        }
      </article>
    </>
  )
}

export default Admin