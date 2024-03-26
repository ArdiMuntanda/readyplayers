import React, { useState } from 'react'
import Menu from '../components/Menu'
import Modal from '../components/Modal';
import Newsletter from '../components/Newsletter';

function OneCompet() {
  const [isOpen, setIsOpen] = useState(false);
  function toggleModal (value) {
    console.log(value)
    setIsOpen(value);
  } 
  return (
    <>
      {isOpen && 
        <Modal isOpen={isOpen} toggle={toggleModal} >
          <h1 className='font-bold text-2xl mb-3'>Formulaire d'inscription</h1>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Similique dicta culpa natus, aspernatur itaque rerum quia, provident reiciendis molestiae quo modi eius tempora omnis quidem rem quos impedit maxime repudiandae?</p>
        </Modal>
      }
      <header className='bg-secondary-bg'>
        <Menu />
      </header>
      <section className='sm:flex items-center justify-around p-5'>
        <div >
          <img src='../images/Cybermonday-Social-Media-Banner-2.png' alt="" className='sm:w-[55%]'/>
        </div>
        <div className='bg-secondary-bg rounded p-4 my-3 text-white'>
          <h1 className="font-bold text-2xl ">Titre de la competition</h1>
          <h3 className='font-bold text-lg my-2'>Description</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis excepturi consequatur blanditiis accusamus animi minima impedit doloribus fuga placeat alias. Quo a qui quos velit. Nostrum aspernatur illum nam quo!</p>
          <p>

          </p>
          <button onClick={()=>toggleModal(true)} className='bg-orange my-3 py-1 px-3 rounded cursor-pointer'>M'inscrire</button>

        </div>
      </section>
      <section className=' bg-secondary-bg py-3 '>
        <Newsletter />
      </section>
    </>
  )
}

export default OneCompet