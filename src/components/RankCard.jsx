import React from 'react'
import RankElement from './RankElement'
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';

function RankCard(props) {
  const [clientList, setClientList] = useState([]);
  useEffect(() => {
    axios.get('https://server.readyplayers.net/api/clients/').then((response) => setClientList(response.data)
    );
    console.log(clientList);
  }, [])
  return (
    <>
        <div className='bg-secondary-bg w-[100%] sm:w-[45%]  mx-3 p-4'>
            <h3 className='font-bold text-lg text-center'>{props.competition}</h3>
            <div className=' mt-1.5'>
                {props.ranking.map((id, index) => {
                  if (clientList.length != 0) {
                    let client = clientList.filter(element => element.id == id);
                    return <div key={index} className='flex p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
                      <h3 className='font-bold text-lg '>{index + 1}</h3>
                      <div className=' relative h-8 w-14 mx-2'>
                        <img src={client[0].avatar == "" ? '../images/icons/utilisateur.png' : client[0].avatar} className='absolute w-14 h-14 rounded-[50%] bg-secondary-bg p-1 left-0 -top-3 border-solid border-[2px] border-line-color' />
                      </div>
                      <div  >
                        <h3 className='font-bold text-lg w-[50%] text-left mr-4'>{client[0].username}</h3>
                        <div className='text-sm hidden md:block'>{client[0].info}</div>
                      </div>
                    </div>
                  }
                  }
              )}
                
            </div>
        </div>
    </>
  )
}

export default RankCard