import React from 'react'
import Menu from '../components/Menu'
import { Link } from 'react-router-dom'
import Newsletter from '../components/Newsletter'

function Home() {
  return (
    <>
    <header className='w-100'>
        <Menu />
        <section className='block sm:flex items-center justify-evenly w-[100%] h-[90vh] '>
            <div className='w-[100%] sm:w-6/12 '>
                <div className='relative w-[100%] h-[50vh] sm:h-[80vh] sm:ml-4'>
                    <img src="../images/2.png" alt="cover image" className='absolute top-0 left-[20%]  h-[30%] sm:h-[25] -rotate-12 '/>
                    <img src="../images/3.png" alt="cover image" className='absolute right-[10%] bottom-[10%] h-[30%] sm:h-[25] rotate-12'/>


                    <img src="../images/scrabble v.png" alt="cover image" className='absolute left-[35%] bottom-[32%]  h-[17%] sm:h-[15%] -rotate-45 '/>
                    <img src="../images/scrabble w.png" alt="cover image" className='absolute right-[10%] top-[25%] h-[17%] sm:h-[15%] rotate-90'/>
                    <img src="../images/scrabble A.png" alt="cover image" className='absolute top-[10%] left-[30%]   h-[17%] sm:h-[15%]'/>

                    <img src="../images/pad.png" alt="cover image" className='absolute bottom-[50%] translate-y-[50%] w-[100%] '/>

                    <img src="../images/1.png" alt="cover image" className='absolute left-[25%] bottom-[20%]  h-[30%] sm:h-[25] -rotate-12 '/>
                </div>

            </div>
            <article className=' sm:w-1/2 h-auto text-center sm:text-left '>
                <h1 className='px-10 py-2 text-white text-4xl font-bold'>Value Statement</h1>
                <p className='text-white px-10 pb-5'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Qui ab neque delectus excepturi aspernatur, fuga aperiam atque molestias ea vitae quae laborum tenetur. Vel mollitia obcaecati hic provident atque et!</p>
                <Link to='/reservations/' className='m-10 px-4 py-1 text-white bg-turquoise rounded'>Reservez</Link>
            </article>
        </section>
    </header>
    <section className=' bg-secondary-bg py-3'>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>What we offer</h2>
        <div className='flex flex-wrap justify-center items-center'>
            <div className=' w-[85%] sm:w-[20%] h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-10'>
                <img src="" alt="" className='h-[20vh] sm:h-[25vh]'/>
                <h3 className='font-bold text-lg'>Un Lieu de divertissement</h3>
                <p>Découvrez une large variété de jeux, sur différents support, 
dans un espace très confortable.</p>
            </div>
            <div className='w-[85%] sm:w-[20%] h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-10'>
                <img src="" alt="" className='h-[20vh] sm:h-[25vh]'/>
                <h3 className='font-bold text-lg'>Lieu de compétition</h3>
                <p>Compétissez dans divers tournois et gagnez des prix.</p>
            </div>
            <div className='w-[85%] sm:w-[20%] h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-10'>
                <img src="" alt="" className='h-[20vh] sm:h-[25vh]'/>
                <h3 className='font-bold text-lg'>Un Lieu pour Socialiser entre gamer</h3>
                <p>Faites partie de la communauté de jeux vidéo , et de passionné de jeux de societé divers.</p>
            </div>

        </div>
    </section>
    <section>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Nos Consoles</h2>
        <article className='flex flex-wrap justify-center items-center'>
            <div className='w-[85%] sm:w-[20%] shadow-md shadow-turquoise  h-[30vh] sm:h-[40vh] bg-secondary-bg rounded p-3 text-white text-center m-10'>
                <img src="" alt="" className='h-[20vh] sm:h-[25vh]'/>
                <h3 className='font-bold text-lg'>Playstation 4</h3>
            </div>
            <div className='w-[85%] shadow-md shadow-turquoise sm:w-[20%] h-[30vh] sm:h-[40vh] bg-secondary-bg rounded p-3 text-white text-center m-10'>
                <img src="" alt="" className='h-[20vh] sm:h-[25vh]'/>
                <h3 className='font-bold text-lg'>Playstation 5</h3>
            </div>
            <div className='w-[85%] sm:w-[20%] shadow-md shadow-turquoise h-[30vh] sm:h-[40vh] bg-secondary-bg rounded p-3 text-white text-center m-10'>
                <img src="" alt="" className='h-[20vh] sm:h-[25vh]'/>
                <h3 className='font-bold text-lg'>Nintendo switch</h3>
            </div>
            <div className='w-[85%] sm:w-[20%] shadow-md shadow-turquoise h-[30vh] sm:h-[40vh] bg-secondary-bg rounded p-3 text-white text-center m-10'>
                <img src="" alt="" className='h-[20vh] sm:h-[25vh]'/>
                <h3 className='font-bold text-lg'>Meta Quest 2</h3>
            </div>
            <div className='w-[85%] sm:w-[20%] shadow-md shadow-turquoise h-[30vh] sm:h-[40vh] bg-secondary-bg rounded p-3 text-white text-center m-10'>
                <img src="" alt="" className='h-[20vh] sm:h-[25vh]'/>
                <h3 className='font-bold text-lg'>XBox</h3>
            </div>
        </article>
    </section>
    <section className=' bg-secondary-bg py-3 '>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Localisation</h2>
        <div className="sm:flex items-center justify-around margin-auto mb-8">
            <img src="" alt="" className='w-[80%] sm:w-[40%]  h-[40vw] m-auto'/>
            <p className='sm:w-[40%] text-center sm:text-left mt-3 text-white'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas ex quidem accusantium atque itaque iure dolore veniam dolorem.
            </p>
        </div>
    <Newsletter />
    </section>
    </>
  )
}

export default Home