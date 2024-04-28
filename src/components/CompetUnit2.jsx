import React from 'react'
import { Link } from 'react-router-dom'

function CompertUnit2(props) {
  console.log(props.id)
  return (
    <div className='bg-primary-bg w-[100%] sm:w-[30%]  mx-3 my-3 p-4 text-white'>
        <Link to={'/competitions/'+props.id} >
            <img src={props.cover} alt="competition cover" className='h-[50vh] bg-secondary-bg mb-2 m-auto'/>
            <h3 className='font-bold text-lg'>{props.name}</h3>
        </Link>
            <div className='flex justify-between mt-1.5'>
                <div>{props.game}</div>
                <div onClick={()=>props.openForm(true, props.id)} className='bg-orange py-1 px-3 rounded cursor-pointer'>M'inscrire</div>
            </div>
        
    </div>
  )
}

export default CompertUnit2