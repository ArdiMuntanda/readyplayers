import React from 'react'
import { Link } from 'react-router-dom'
import dayjs from 'dayjs'
import extractDate from '../utils/dateFormat';

function CompertUnit2(props) {
  return (
    <div className='bg-primary-bg w-[100%] md:w-[30%]  mx-3 my-3 p-4 text-white'>
        <Link to={'/competitions/'+props.id} >
            <img src={props.cover} alt="competition cover" className='w-[100%] bg-secondary-bg mb-2 m-auto'/>
            <h3 className='font-bold text-lg'>{props.name}</h3>
        </Link>
            <div className='flex justify-between items-center mt-1.5'>
              <div>{extractDate(props.date)}</div>
              <button onClick={()=>props.openForm(true, props.id)} className='bg-orange py-1 px-3 rounded cursor-pointer'>M'inscrire</button>
            </div>
        
    </div>
  )
}

export default CompertUnit2