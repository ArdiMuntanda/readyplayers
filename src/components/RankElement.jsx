import React from 'react'

function RankElement(props) {
  return (
    <div className='flex justify-between p-2 items-center border-solid border-[2px] border-line-color rounded relative mt-3  '>
        <h3 className='font-bold text-lg'>{props.rank}</h3>
        <img src={props.avatar == "" ? '../images/icons/utilisateur.png' : props.avatar} className='absolute w-14 h-14 rounded-[50%] left-8 bg-secondary-bg p-1 border-solid border-[2px] border-line-color' />
        <h3 className='font-bold text-lg'>{props.name}</h3>
        <div className='text-sm hidden md:block'>{props.info}</div>
    </div>
  )
}

export default RankElement