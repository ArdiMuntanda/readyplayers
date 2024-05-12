import React from 'react'
import dayjs from 'dayjs';
import extractDate from '../utils/dateFormat';

function CompetitionCard(props) {
  return (
    <div className='bg-primary-bg rounded p-3 text-white w-[45%] sm:w-[30%] ' >
      <img src={props.flyer} alt="flyer de la competition" className='cursor-pointer w-[100%] ' onClick={() => props.select(props.id)}/>
      <h3 className='font-bold text-xl cursor-pointer' onClick={() => props.select(props.id)}>{props.name}</h3>
      <div className='flex justify-between items-center'>
        <div>{extractDate(props.date)}</div>
        <div className='flex items-center justify-end'>
          <img src="../../images/icons/edit.png" alt="edit icon" className='w-4 m-2 hover:opacity-70 cursor-pointer' onClick={() => {
            props.edit(props.id); 
          }}/>
          <img src="../../images/icons/delete.png" alt="delete icon" className='w-4 m-2 hover:opacity-70 cursor-pointer' onClick={() => props.delete(props.id)}/>
        </div>
      </div>
    </div>
  )
}

export default CompetitionCard