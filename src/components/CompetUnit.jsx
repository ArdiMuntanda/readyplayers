import dayjs from 'dayjs'
import React from 'react'
import { Link } from 'react-router-dom'
import extractDate from '../utils/dateFormat';

function CompertUnit(props) {
  return (
    <div className='bg-primary-bg w-[100%] sm:w-[45%]  mx-1 sm:mx-3 p-4'>
        <img src={props.cover} alt="competition cover" className='w-[75%] bg-secondary-bg mb-2 m-auto'/>
        <h3 className='font-bold text-lg'>{props.name}</h3>
        <div className='flex justify-between mt-1.5'>
            <div>{extractDate(props.date)}</div>
            <Link to={'/competitions/'+props.competId} className='bg-orange py-1 px-3 rounded'>M'inscrire</Link>
        </div>
    </div>
  )
}

export default CompertUnit