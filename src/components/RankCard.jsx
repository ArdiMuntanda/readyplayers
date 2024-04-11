import React from 'react'
import RankElement from './RankElement'
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';

function RankCard(props) {
  const [clientList, setClientList] = useState([]);
  useEffect(() => {
    let ranks=[]; 
    props.ranking.forEach((element) => {
      axios.get('http://localhost:3000/api/clients/'+element).then((response) => ranks.push(response.data[0]))
    })
    setClientList(ranks);
  }, [])
  return (
    <>
        <div className='bg-secondary-bg w-[100%] sm:w-[40%]  mx-3 p-4'>
            <h3 className='font-bold text-lg text-center'>{props.competition}</h3>
            <div className=' mt-1.5'>
                {clientList.map((client, index) => <div key={index} className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                  <h3 className='font-bold text-lg'>{index + 1}</h3>
                  <img src={client.avatar == "" ? '../images/icons/utilisateur.png' : client.avatar} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
                  <h3 className='font-bold text-lg'>{client.name}</h3>
                  <div className='text-sm hidden md:block'>{client.info}</div>
              </div>
              )}
                
            </div>
        </div>
    </>
  )
}

export default RankCard