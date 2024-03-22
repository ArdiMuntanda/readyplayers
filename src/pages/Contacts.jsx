import React from 'react'
import Menu from '../components/Menu'
import Newsletter from '../components/Newsletter'
import Title from '../components/Title'

function Contacts() {
  return (
    <>
      <header className='bg-secondary-bg'>
        <Menu />
      </header>
      <section className='  sm:flex items-center justify-around py-5'>
        <img src="../images/contacts.svg" alt="" className=' w-[70%] m-auto sm:w-[50%]'/>
        <form action="" className='bg-secondary-bg w-[90%] sm:w-[45%] rounded px-6 py-8 text-white m-auto'>
          <h1 className='text-2xl font-bold mb-3'>Formulaire de contact</h1>
          <input type="text" name="username" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder="Votre nom d'utilisateur"/>
          <input type="email" name="email" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre adresse Email'/>
          <input type="text" name="tel" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre numéro de téléphone'/>
          <input type="text" name="subject" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Sujet'/>
          <textarea name="" id="" cols="30" rows="10" className='bg-primary-bg rounded p-2 my-2 w-[90%] h-20'>Votre message</textarea><br />
          <input type="submit" value="Envoyer" className='bg-turquoise py-1 px-4 rounded font-bold ' />
        </form>
      </section>
      <section className='py-8 '>
        <Title>Questions fréquemment posée</Title>
        <div className='w-[80%] m-auto my-3 bg-secondary-bg p-3 rounded '>
          <h3 className='text-white font-bold text-lg mb-2'>1. Question numero une</h3>
          <p className='text-white opacity-90'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde atque magnam aliquam nam qui nulla nesciunt numquam consequatur. Maiores quis nostrum, aperiam vero incidunt numquam. Tenetur dolorem maiores placeat sequi.</p>
        </div>
        <div className='w-[80%] m-auto my-3 bg-secondary-bg p-3 rounded '>
          <h3 className='text-white font-bold text-lg mb-2'>2. Question numero une</h3>
          <p className='text-white opacity-90'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde atque magnam aliquam nam qui nulla nesciunt numquam consequatur. Maiores quis nostrum, aperiam vero incidunt numquam. Tenetur dolorem maiores placeat sequi.</p>
        </div>
        <div className='w-[80%] m-auto my-3 bg-secondary-bg p-3 rounded '>
          <h3 className='text-white font-bold text-lg mb-2'>3. Question numero une</h3>
          <p className='text-white opacity-90'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde atque magnam aliquam nam qui nulla nesciunt numquam consequatur. Maiores quis nostrum, aperiam vero incidunt numquam. Tenetur dolorem maiores placeat sequi.</p>
        </div>
      </section>
      <section className='bg-secondary-bg py-5'>
        <Newsletter />  

      </section>
    </>
  )
}

export default Contacts