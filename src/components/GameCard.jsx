import React from 'react'

function GameCard(props) {
  return (
    <div className=' border-[2px] border-line-color border-solid min-w-[165px] w-[40%]  sm:min-w-[200px] sm:w-[25%] p-3 text-white m-4'>
        <img src={props.cover} alt={props.game + 'cover'} className='w-[100%] m-auto' />
        <h3 className='font-bold text-xl mt-2 '> {props.game}</h3>
        <span className='text-sm opacity-70'>{props.console}</span>
    </div>
  )
}

export default GameCard