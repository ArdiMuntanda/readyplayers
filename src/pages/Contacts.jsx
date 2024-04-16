import React, { useState } from 'react'
import Menu from '../components/Menu'
import Newsletter from '../components/Newsletter'
import Title from '../components/Title'
import axios from 'axios'

function Contacts() {
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({
    username: "",
    email: "",
    tel: "",
    subject: "",
    message: "",
  })

  function onValueChange (e) {
    const {name, value} = e.target;
    setForm((prev) => {
      return {
        ...prev, 
        [name]: value
      }
    })
  }

  function onFormSubmit (e) {
    e.preventDefault(); 
    // send the message as email 
    axios.post("https://server.readyplayers.net/api/newsletter/", {
      source: form.email, 
      destination: 'readyplayersdrc@gmail.com',
      subject: form.subject, 
      message: form.message
    }).then((response) => {
      if (response.data.success) {
        setMsg(response.data.msg); 
      }
    }).catch((error) => {
      setMsg(error)
    })
  }
  return (
    <>
      <header className='bg-secondary-bg'>
        <Menu />
      </header>
      <section className='  sm:flex items-center justify-around py-5'>
        <img src="../images/contacts.svg" alt="" className=' w-[70%] m-auto sm:w-[50%]'/>
        <form action="" className='bg-secondary-bg w-[90%] sm:w-[45%] rounded px-6 py-8 text-white m-auto'>
          <h1 className='text-2xl font-bold mb-3'>Formulaire de contact</h1>
          <input type="text" name="username" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder="Votre nom d'utilisateur" value={form.username} onChange={onValueChange}/>
          <input type="email" name="email" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre adresse Email' value={form.email} onChange={onValueChange}/>
          <input type="text" name="tel" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre numéro de téléphone' value={form.tel} onChange={onValueChange}/>
          <input type="text" name="subject" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Sujet' value={form.subject} onChange={onValueChange}/>
          <textarea name="message" id="" cols="30" rows="10" className='bg-primary-bg rounded p-2 my-2 w-[90%] h-20' value={form.message} onChange={onValueChange}>Votre message</textarea><br />
          <input type="submit" value="Envoyer" className='bg-turquoise py-1 px-4 rounded font-bold hover:opacity-70 cursor-pointer' onClick={onFormSubmit}/>
          {msg != '' && <><br /><p className='text-orange'>{msg}</p></>}
        </form>
      </section>
      <section className='py-8 '>
        <Title>Questions fréquemment posée</Title>
        <div className='w-[80%] m-auto my-3 bg-secondary-bg p-3 rounded '>
          <h3 className='text-white font-bold text-lg mb-2'>1. Question numero une</h3>
          <p className='text-white opacity-90'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde atque magnam aliquam nam qui nulla nesciunt numquam consequatur. Maiores quis nostrum, aperiam vero incidunt numquam. Tenetur dolorem maiores placeat sequi.</p>
        </div>
        <div className='w-[80%] m-auto my-3 bg-secondary-bg p-3 rounded '>
          <h3 className='text-white font-bold text-lg mb-2'>2. Question numero une</h3>
          <p className='text-white opacity-90'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde atque magnam aliquam nam qui nulla nesciunt numquam consequatur. Maiores quis nostrum, aperiam vero incidunt numquam. Tenetur dolorem maiores placeat sequi.</p>
        </div>
        <div className='w-[80%] m-auto my-3 bg-secondary-bg p-3 rounded '>
          <h3 className='text-white font-bold text-lg mb-2'>3. Question numero une</h3>
          <p className='text-white opacity-90'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde atque magnam aliquam nam qui nulla nesciunt numquam consequatur. Maiores quis nostrum, aperiam vero incidunt numquam. Tenetur dolorem maiores placeat sequi.</p>
        </div>
      </section>
      <section className='bg-secondary-bg py-5'>
        <Newsletter />  

      </section>
    </>
  )
}

export default Contacts