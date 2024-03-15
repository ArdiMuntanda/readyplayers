import React from 'react'

function Newsletter() {
  return (
    <>
        <section className='bg-turquoise w-[95%] p-5 my-5 mx-auto rounded'>
          <h3 className='font-bold text-center text-xl'>Newsletter</h3>
          <p className='text-secondary-bg text-sm text-center'>Rejoignez la newsletter pour rester informé de toutes les nouveautés en jeux et en compétition</p>
            <div className='flex flex-wrap justify-around items-center my-2 '>
                <input type='text' name='username' placeholder="Votre nom d'utilisateur" className='m-2 text-center rounded w-[33%] py-1.5 px-4'/>
                <input type='text' name='tel' placeholder="Votre numéro de téléphone" className='m-2 text-center rounded w-[33%] py-1.5 px-4'/>
                <input type='submit' placeholder="Votre nom d'utilisateur" className=' bg-orange m-3 text-center rounded py-1.5 px-4 text-white'/>
            </div>
        </section>
    </>
  )
}

export default Newsletter