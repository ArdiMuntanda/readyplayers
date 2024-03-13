import React from 'react'
import Menu from '../components/Menu'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <header className='w-100'>
        <Menu />
        <div className='flex items-center'>
            <div className='w-[50%] flex'>
                <img src="../images/1.png" alt="cover image" />
                <img src="../images/pad.png" alt="cover image" />

                <img src="../images/2.png" alt="cover image" />
                <img src="../images/3.png" alt="cover image" />

            </div>
            <article className='w-[50%]'>
                <h1>Value Statement</h1>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Qui ab neque delectus excepturi aspernatur, fuga aperiam atque molestias ea vitae quae laborum tenetur. Vel mollitia obcaecati hic provident atque et!</p>
                <Link to='/reservations/' />
            </article>
        </div>
    </header>
  )
}

export default Home