import React from 'react'
import RankElement from './RankElement'

function HebdoRanking() {
  return (
    <>
        <section className=' bg-primary-bg py-6 px-3 '>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Classements hebdomadaires</h2>
        <article className=' w-[100%]  h-[65vh] sm:h-[75vh] text-white  flex justify-between items-center'>
            <div className='bg-secondary-bg  p-3 w-15 rounded  h-12 hover:opacity-80 cursor-pointer' > <img src="../images/icons/previous.png" alt="previous button" className='w-4' /> </div>
            
            <div className='relative w-[85%] h-[100%] overflow-hidden '>
                <div className='flex items-center justify-around absolute w-[300%] sm:w-[150%] h-[100%] top-0 left-0'>
                    <div className='bg-secondary-bg w-[100%] sm:w-[40%]  mx-3 p-4'>
                        <h3 className='font-bold text-lg text-center'>Competition Name</h3>
                        <div className=' mt-1.5'>
                            
                            <RankElement avatar='' name='Player Name' info="" rank={1} />
                            <RankElement avatar='' name='Player Name' info="" rank={2} />
                            <RankElement avatar='' name='Player Name' info="" rank={3} />
                            <RankElement avatar='' name='Player Name' info="" rank={4} />
                            <RankElement avatar='' name='Player Name' info="" rank={5} />
                            
                        </div>


                    </div>
                    <div className='bg-secondary-bg w-[100%] sm:w-[40%]  mx-3 p-4'>
                        <h3 className='font-bold text-lg text-center'>Competition Name</h3>
                        <div className=' mt-1.5'>
                            
                            <RankElement avatar='' name='Player Name' info="" rank={1} />
                            <RankElement avatar='' name='Player Name' info="" rank={2} />
                            <RankElement avatar='' name='Player Name' info="" rank={3} />
                            <RankElement avatar='' name='Player Name' info="" rank={4} />
                            <RankElement avatar='' name='Player Name' info="" rank={5} />
                            
                        </div>


                    </div>
                    <div className='bg-secondary-bg w-[100%] sm:w-[40%]  mx-3 p-4'>
                        <h3 className='font-bold text-lg text-center'>Competition Name</h3>
                        <div className=' mt-1.5'>
                            
                            <RankElement avatar='' name='Player Name' info="" rank={1} />
                            <RankElement avatar='' name='Player Name' info="" rank={2} />
                            <RankElement avatar='' name='Player Name' info="" rank={3} />
                            <RankElement avatar='' name='Player Name' info="" rank={4} />
                            <RankElement avatar='' name='Player Name' info="" rank={5} />
                            
                        </div>


                    </div>
                    
                    
                </div>
            </div>
            <div className='bg-secondary-bg p-3 w-15 rounded h-12 hover:opacity-80 cursor-pointer' > <img src="../images/icons/next.png" alt="next button" className='w-4'/> </div>
        </article>
    </section>
    </>
  )
}

export default HebdoRanking