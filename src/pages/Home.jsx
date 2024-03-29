import React from 'react'
import Menu from '../components/Menu'
import { Link } from 'react-router-dom'
import Newsletter from '../components/Newsletter'
import CompetUnit from '../components/CompetUnit'

function Home(props) {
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
                <img src="../images/jeux-de-societe.png" alt="" className='h-[20vh] sm:h-[25vh] m-auto'/>
                <h3 className='font-bold text-lg'>Un Lieu de divertissement</h3>
                <p>Découvrez une large variété de jeux, sur différents support, 
dans un espace très confortable.</p>
            </div>
            <div className='w-[85%] sm:w-[20%] h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-10'>
                <img src="../images/podium.png" alt="" className='h-[20vh] sm:h-[25vh] m-auto p-4'/>
                <h3 className='font-bold text-lg'>Lieu de compétition</h3>
                <p>Compétissez dans divers tournois et gagnez des prix en tout genre.</p>
            </div>
            <div className='w-[85%] sm:w-[20%] h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-10'>
                <img src="../images/communaute.png" alt="" className='h-[20vh] sm:h-[25vh] m-auto p-4'/>
                <h3 className='font-bold text-lg'>Un Lieu pour Socialiser entre gamer</h3>
                <p>Faites partie de la communauté de jeux vidéo , et de passionné de jeux de societé divers.</p>
            </div>

        </div>
    </section>
    <section>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Nos Consoles</h2>
        <article className='flex flex-wrap justify-center items-center'>
            <div className='w-[40%] sm:w-[20%] shadow-md shadow-turquoise bg-secondary-bg rounded p-3 text-white text-center m-3 sm:m-10'>
                <img src="../images/playstation.png" alt="" className='h-[15vh] sm:h-[20vh] p-4 m-auto'/>
                <h3 className='font-bold text-lg'>Playstation 4</h3>
            </div>
            <div className='w-[40%] shadow-md shadow-turquoise sm:w-[20%]  bg-secondary-bg rounded p-3 text-white text-center m-3 sm:m-10'>
                <img src="../images/playstation.png" alt="" className='h-[15vh] sm:h-[20vh] p-4 m-auto'/>
                <h3 className='font-bold text-lg'>Playstation 5</h3>
            </div>
            <div className='w-[40%] sm:w-[20%] shadow-md shadow-turquoise  bg-secondary-bg rounded p-3 text-white text-center m-3 sm:m-10'>
                <img src="../images/nintendo-switch croped .png" alt="" className='h-[15vh] sm:h-[20vh] m-auto'/>
                <h3 className='font-bold text-lg'>Nintendo switch</h3>
            </div>
            <div className='w-[40%] sm:w-[20%] shadow-md shadow-turquoise  bg-secondary-bg rounded p-3 text-white text-center m-3 sm:m-10'>
                <img src="" alt="" className='h-[15vh] sm:h-[20vh]'/>
                <h3 className='font-bold text-lg'>Meta Quest 2</h3>
            </div>
            <div className='w-[40%] sm:w-[20%] shadow-md shadow-turquoise  bg-secondary-bg rounded p-3 text-white text-center m-3 sm:m-10'>
                <img src="../images/Xbox.png" alt="" className='h-[15vh] sm:h-[20vh] m-auto p-3'/>
                <h3 className='font-bold text-lg'>XBox</h3>
            </div>
        </article>

    </section>
    <section className='text-center my-8'>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Nos Jeux les plus populaires</h2>
        <article className='flex flex-wrap justify-center items-center pb-8'>
            <div className='w-[40%] sm:w-[20%]  h-[60vh] sm:h-[55vh]  m-3'>
                <div className='p-3 text-white text-center border-solid border-[2px] border-line-color '>
                    <img src="../images/covers/MK1.jpg" alt="" className='h-[50vh] sm:h-[50vh] bg-secondary-bg '/>
                    <h3 className='font-bold text-lg'>Nom du jeu</h3>
                </div>
            </div>
            <div className='w-[40%] sm:w-[20%]  h-[60vh] sm:h-[55vh]  m-3'>
                <div className='p-3 text-white text-center border-solid border-[2px] border-line-color '>
                    <img src="../images/covers/tekken.jpg" alt="" className='h-[50vh] sm:h-[50vh] bg-secondary-bg '/>
                    <h3 className='font-bold text-lg'>Nom du jeu</h3>
                </div>
            </div>
            <div className='w-[40%] sm:w-[20%]  h-[60vh] sm:h-[55vh]  m-3'>
                <div className='p-3 text-white text-center border-solid border-[2px] border-line-color '>
                    <img src="../images/covers/MK1.jpg" alt="" className='h-[50vh] sm:h-[50vh] bg-secondary-bg '/>
                    <h3 className='font-bold text-lg'>Nom du jeu</h3>
                </div>
            </div>
            <div className='w-[40%] sm:w-[20%]  h-[60vh] sm:h-[55vh]  m-3'>
                <div className='p-3 text-white text-center border-solid border-[2px] border-line-color '>
                    <img src="../images/covers/tekken.jpg" alt="" className='h-[50vh] sm:h-[50vh] bg-secondary-bg '/>
                    <h3 className='font-bold text-lg'>Nom du jeu</h3>
                </div>
            </div>
        </article>
        <Link to='/jeux/' className='m-10 px-4 py-1 text-white bg-turquoise rounded'>Voir plus</Link>
    </section>
    <section className=' bg-secondary-bg py-6 px-3 '>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Nos compétitions en cours</h2>
        <article className=' w-[100%]  h-[65vh] sm:h-[75vh] text-white  flex justify-between items-center'>
            <div className='bg-primary-bg  p-3.5 w-15 rounded  h-15 hover:opacity-80 cursor-pointer' > <img src="../images/icons/previous.png" alt="previous button" className='w-4' /> </div>
            
            <div className='relative w-[85%] h-[100%] overflow-hidden'>
                <div className='flex items-center justify-around absolute w-[300%] sm:w-[150%] h-[100%] top-0 left-0'>
                    <CompetUnit name='Competition Name' cover='../images/Cybermonday-Social-Media-Banner-2.png' game='Game' />
                    <CompetUnit name='Competition Name' cover='../images/Cybermonday-Social-Media-Banner-2.png' game='Game' />
                    <CompetUnit name='Competition Name' cover='../images/Cybermonday-Social-Media-Banner-2.png' game='Game' />
                </div>
            </div>
            <div className='bg-primary-bg p-3.5 w-15 rounded h-15 hover:opacity-80 cursor-pointer' > <img src="../images/icons/next.png" alt="next button" className='w-4'/> </div>
        </article>
    </section>
    <section className=' bg-primary-bg py-6 px-3 '>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Classements hebdomadaires</h2>
        <article className=' w-[100%]  h-[65vh] sm:h-[75vh] text-white  flex justify-between items-center'>
            <div className='bg-secondary-bg  p-3 w-15 rounded  h-12 hover:opacity-80 cursor-pointer' > <img src="../images/icons/previous.png" alt="previous button" className='w-4' /> </div>
            
            <div className='relative w-[85%] h-[100%] overflow-hidden '>
                <div className='flex items-center justify-around absolute w-[300%] sm:w-[150%] h-[100%] top-0 left-0'>
                    <div className='bg-secondary-bg w-[100%] sm:w-[40%]  mx-3 p-4'>
                        <h3 className='font-bold text-lg text-center'>Competition Name</h3>
                        <div className=' mt-1.5'>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>1</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>2</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>3</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>4</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between  p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>5</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg md:pr-4 '>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            
                        </div>


                    </div>
                    <div className='bg-secondary-bg w-[100%] sm:w-[40%]  mx-3 p-4'>
                        <h3 className='font-bold text-lg text-center'>Competition Name</h3>
                        <div className=' mt-1.5'>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>1</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>2</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>3</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>4</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>5</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            
                        </div>


                    </div>
                    <div className='bg-secondary-bg w-[100%] sm:w-[40%]  mx-3 p-4'>
                        <h3 className='font-bold text-lg text-center'>Competition Name</h3>
                        <div className=' mt-1.5'>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>1</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>2</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>3</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>4</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                                <h3 className='font-bold text-lg'>5</h3>
                                <img src={'../images/icons/utilisateur.png'} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                                <h3 className='font-bold text-lg'>Player Name</h3>
                                <div className='text-sm hidden md:block'>information</div>
                            </div>
                            
                        </div>


                    </div>
                    
                    
                </div>
            </div>
            <div className='bg-secondary-bg p-3 w-15 rounded h-12 hover:opacity-80 cursor-pointer' > <img src="../images/icons/next.png" alt="next button" className='w-4'/> </div>
        </article>
    </section>
    <section className=' bg-secondary-bg py-3 '>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Localisation</h2>
        <div className="sm:flex items-center justify-around margin-auto mb-8">
            <img src="../images/location.jpeg" alt="" className='w-[80%] sm:w-[40%]   m-auto border-[2px] border-line-color border-solid p-2 '/>
            <p className='sm:w-[40%] text-center sm:text-left mt-3 text-white'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas ex quidem accusantium atque itaque iure dolore veniam dolorem. <br /><br />
            <Link to='/reservations/' className=' px-4 py-1 text-white bg-turquoise rounded'>Reserver Maintenant</Link>
            </p>
        </div>
        <Newsletter />
    </section>
    
    </>
  )
}

export default Home