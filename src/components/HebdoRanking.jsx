import React from 'react'
import RankElement from './RankElement'
import { useState } from 'react';
import RankCard from './RankCard';
import { useEffect } from 'react';
import axios from 'axios';

function HebdoRanking() {
    const [ranks, setRanks] = useState([]); 
    const [currentRanks, setCurrentRanks] = useState(0);
    function previousRanks() {
        if (currentRanks == 0) setCurrentRanks(ranks.length -1);
        else setCurrentRanks(currentRanks-1);
    }
    function nextRanks() {
        if (currentRanks == ranks.length -1) setCurrentRanks(0);
        else setCurrentRanks(currentRanks+1);
    }
    useEffect(() => {
        axios.get('https://server.readyplayers.net/api/rankings/').then((response) => {
            console.log(response.data)
            if(response.data.length != 0) {
                setRanks(response.data);
            }
        })

        return () => {
            setRanks([]); 
        }
    }, [])
  return (
    <>
        <section className=' bg-primary-bg py-6 px-3 '>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Classements hebdomadaires</h2>
        <article className=' w-[100%]  h-[65vh] sm:h-[75vh] text-white  flex justify-between items-center'>
            {ranks.length === 0 ? <p className='text-white text-xl text-center w-[100%]'>Aucun Classement n'a été trouvé ...</p>
        : <>
            <div className='bg-secondary-bg p-2 sm:p-3.5 sm:w-15 rounded  h-15 hover:opacity-80 cursor-pointer'  onClick={previousRanks}> <img src="../images/icons/previous.png" alt="previous button" className='w-4'/> </div>
            
            <div className='relative w-[85%] h-[100%] overflow-hidden '>
                <div className={`hidden sm:flex  transition ease-out duration-40 items-center justify-around h-[100%] `} style={{
                    width: `${ranks.length == 1 ? 100 : ranks.length * 50}%`,
                    transform: `translateX(${- currentRanks * (100 / ranks.length)}%)`
                }}>
                    {ranks && ranks.map((rank) => <RankCard key={rank.id} competition={rank.name} ranking={JSON.parse(rank.classement)} /> )}
                </div>

                <div className={`flex sm:hidden transition ease-out duration-40 items-center justify-around h-[100%] `} style={{
                    width: `${ranks.length * 100}%`, 
                    transform: `translateX(${- currentRanks * (100 / ranks.length)}%)`
                }}>
                    {ranks && ranks.map((rank) => <RankCard key={rank.id} competition={rank.name} ranking={JSON.parse(rank.classement)} /> )}
                </div>
            </div>
            <div className='bg-secondary-bg p-2 sm:p-3.5 sm:w-15 rounded  h-15 hover:opacity-80 cursor-pointer' onClick={nextRanks}> <img src="../images/icons/next.png" alt="next button" className='w-4'/> </div>
            </>}
        </article>
    </section>
    </>
  )
}

export default HebdoRanking