import React, { useState } from 'react'

function Modal(props) {
        return (
          <section className={'absolute w-[100%]'}>
              <div className='absolute top-0 bg-primary-bg opacity-70 w-[100%] z-10 h-[300vh]' onClick={() => props.toggle(false)}></div>
              <article className={`relative w-[80%] bg-secondary-bg mx-auto  opacity-100 text-white rounded py-8 px-6 z-30 ${props.style}`} >
                  <img src="../images/icons/close.png" alt="icone de fermeture" className='absolute top-3 right-3 h-4 opacity-80 hover:opacity-100 cursor-pointer' onClick={() => props.toggle(false)} />
                  {props.children}
              </article>
          </section>
        )
}

export default Modal