import React from 'react'
import RankElement from './RankElement'

function RankCard(props) {
  return (
    <>
        <div className='bg-secondary-bg w-[100%] sm:w-[40%]  mx-3 p-4'>
            <h3 className='font-bold text-lg text-center'>{props.competition}</h3>
            <div className=' mt-1.5'>
                <RankElement rank={1} avatar="" name="Player Name" info="" />
                <RankElement rank={2} avatar="" name="Player Name" info="" />
                <RankElement rank={3} avatar="" name="Player Name" info="" />
                <RankElement rank={4} avatar="" name="Player Name" info="" />
                <RankElement rank={5} avatar="" name="Player Name" info="" />
                
            </div>
        </div>
    </>
  )
}

export default RankCard