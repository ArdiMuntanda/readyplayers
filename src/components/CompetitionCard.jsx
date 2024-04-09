import React from 'react'

function CompetitionCard(props) {
  return (
    <div className='bg-primary-bg rounded p-3 text-white cursor-pointer w-[45%] sm:w-[30%] ' onClick={() => props.select(props.id)}>
      <img src={props.flyer} alt="flyer de la competition" className='w-[100%] '/>
      <h3 className='font-bold text-xl'>{props.name}</h3>
      <span>{props.date}</span>
    </div>
  )
}

export default CompetitionCard