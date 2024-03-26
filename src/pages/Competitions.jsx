import React, { useState } from 'react'
import Menu from '../components/Menu'
import CompertUnit2 from '../components/CompetUnit2'
import Title from '../components/Title'
import HebdoRanking from '../components/HebdoRanking'
import { Link } from 'react-router-dom'
import Modal from '../components/Modal'

function Competitions() {
  const [isOpen, setIsOpen] = useState(true);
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
      <section className=' h-[90vh] sm:flex items-center justify-around py-5'>
        <img src="../images/Competition.svg" alt="" className=' w-[70%] sm:w-[55%] m-auto'/>
        <div className='text-white m-auto w-[85%] sm:w-[40%] text-center sm:text-left'>
          <h1 className='text-4xl font-bold'>Competissez sur vos jeux Favoris</h1>
          <p><br />Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora vel dicta similique, recusandae neque explicabo quis eum pariatur labore eveniet, magnam reiciendis quo quasi repellat quod saepe maxime inventore! Soluta.</p>
        </div>
      </section>
      <section className='bg-secondary-bg py-3 '>
        <Title>Nos Competitions</Title>
        <nav className='flex items-center justify-around sm:w-[70%] m-auto '>
          <div className='py-2 px-4 m-3 bg-primary-bg rounded text-white opacity-80'>Toutes</div>
          <div className='py-2 px-4 m-3 bg-primary-bg rounded text-white opacity-80'>A venir</div>
          <div className='py-2 px-4 m-3 bg-primary-bg rounded text-white opacity-80'>En cours</div>
          <div className='py-2 px-4 m-3 bg-primary-bg rounded text-white opacity-80'>Ancienne</div>
        </nav>
        <div className='flex flex-wrap items-center justify-around p-8 pt-0'>
          <CompertUnit2 name='Competition Name' cover='../images/Cybermonday-Social-Media-Banner-2.png' game='Game' openForm={toggleModal} />
          <CompertUnit2 openForm={toggleModal} name='Competition Name' cover='../images/Cybermonday-Social-Media-Banner-2.png' game='Game' />
          <CompertUnit2 openForm={toggleModal} name='Competition Name' cover='../images/Cybermonday-Social-Media-Banner-2.png' game='Game' />
          
          <CompertUnit2 openForm={toggleModal} name='Competition Name' cover='../images/Cybermonday-Social-Media-Banner-2.png' game='Game' />
          <CompertUnit2 openForm={toggleModal} name='Competition Name' cover='../images/Cybermonday-Social-Media-Banner-2.png' game='Game' />
          <CompertUnit2 openForm={toggleModal} name='Competition Name' cover='../images/Cybermonday-Social-Media-Banner-2.png' game='Game' />

        </div>
        <div className='text-center my-5'>
          <Link to='/jeux/' className='m-10  px-4 py-1 text-white bg-turquoise rounded'>Voir plus</Link>
        </div>
      </section>
      <HebdoRanking />
      <section className='bg-secondary-bg py-3'>
        <div className='bg-turquoise w-[95%] sm:w-[70%] p-5 my-5 mx-auto rounded'>
          <h2 className='text-white text-2xl font-bold  my-4 '>Vous voulez participer aux classements hebdomadaires ?</h2>
     
            <p className='text-secondary-bg text-sm text-justif'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis amet aspernatur in saepe nihil, at accusantium a illo aut dignissimos eligendi pariatur blanditiis fugit suscipit non mollitia dolor asperiores exercitationem.</p>
            <p className='text-secondary-bg text-sm text-justif'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis amet aspernatur in saepe nihil, at accusantium a illo aut dignissimos eligendi pariatur blanditiis fugit suscipit non mollitia dolor asperiores exercitationem.</p><br />
              
          </div>     
      </section>
    </>
  )
}

export default Competitions