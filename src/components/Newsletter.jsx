import axios from 'axios';
import React, { useState } from 'react'

function Newsletter() {
  const [newsletter, setNewsletter] = useState({
    tel: "",
    email: "",
  });
  const[msg, setMsg] = useState('')

  function onValueChange (event) {
    const {name, value} = event.target;
    if (name == 'email') {
      setNewsletter((prev) => {
        return {
          tel: prev.tel,
          email: value
        }
      })
    } else if (name == 'tel') {
      setNewsletter((prev) => {
        return {
          tel: value,
          email: prev.email
        }
      })
    }
  }
  function onSubmit (e) {
    e.preventDefault(); 
    //save on database
    axios.post("https://server.readyplayers.net/api/newsletter/",newsletter).then((response) => {
      if (response.data) {
        setMsg('Vos Coordonnées ont été enregistrée'); 
      } else {
        setMsg("une erreur s'est produite lors de l'enregistrement de vos coordonnées , Veuillez réesayer.");
      }
    })
  }
  return (
    <>
        <section className='bg-turquoise w-[95%] p-5 my-5 mx-auto rounded'>
          <h3 className='font-bold text-center text-xl'>Newsletter</h3>
          <p className='text-secondary-bg text-sm text-center'>Rejoignez la newsletter pour rester informé de toutes les nouveautés en jeux et en compétition</p>
            <div className='flex flex-wrap justify-around items-center my-2 '>
                <input type='email' name='email' placeholder="Votre adresse email" className='m-2 text-center rounded w-[33%] py-1.5 px-4' value={newsletter.email} onChange={onValueChange} />
                <input type='text' name='tel' placeholder="Votre numéro de téléphone" className='m-2 text-center rounded w-[33%] py-1.5 px-4' value={newsletter.tel} onChange={onValueChange}/>
                <input type='submit' value='Enregistrer' className=' bg-orange m-3 text-center rounded py-1.5 px-4 text-white' onClick={onSubmit}/>
                {msg != "" && <>
                <br /><p className='text-orange'>{msg}</p>
                </>}
            </div>
        </section>
    </>
  )
}

export default Newsletter