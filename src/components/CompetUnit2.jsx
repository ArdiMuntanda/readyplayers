import React from 'react'
import { Link } from 'react-router-dom'

function CompertUnit2(props) {
  return (
    <div className='bg-primary-bg w-[100%] sm:w-[30%]  mx-3 my-3 p-4 text-white'>
        <Link to={'/competitions/'+props.id} >
            <img src={props.cover} alt="competition cover" className='h-[50vh] bg-secondary-bg mb-2 m-auto'/>
            <h3 className='font-bold text-lg'>{props.name}</h3>
            <div className='flex justify-between mt-1.5'>
                <div>{props.game}</div>
                <Link to={'/competitions/'+props.id} className='bg-orange py-1 px-3 rounded'>M'inscrire</Link>
            </div>
        </Link>
    </div>
  )
}

export default CompertUnit2