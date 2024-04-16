import React, { useState } from 'react'
import Menu from '../components/Menu'
import Modal from '../components/Modal';
import Newsletter from '../components/Newsletter';
import { Link } from 'react-router-dom';

function OneCompet() {
  const [isOpen, setIsOpen] = useState(false);
  const [id, setId] = useState(null);
  const [form, setForm] = useState({
    username: '',
    name: '',
    email: '',
    tel: '',
    confirm: false,
  })

  function onFormChange(e) {
    const {name, value} = e.target; 
    setForm((prev) => {
      return {
        ...form, 
        [name]: value
      }
    })
  }
  function onFormSubmit(e) {
    e.preventDefault(); 
    //http request to submit the form
    axios.get("https://server.readyplayers.net/api/clients/"+form.tel).then((response) => {
      if (response.length === 1) {
        axios.post('https://server.readyplayers.net/api/participant/', {
          client_id: response[0].id, 
          competition_id: id
        })
        .then((response) => {
          if (response.status === true) {
            toggleModal(false, null); 
          }
        }).catch((error) => {
          setMsg("Une erreure s'est produite lors de votre inscription");
        })
      } else {
        axios.post("https://server.readyplayers.net/api/clients/", {
          "avatar": "", 
          "username": form.username, 
          "fullname": form.name, 
          "tel": form.tel
        }).then((response) => {
          if(response.tel != "") {
            axios.get("https://server.readyplayers.net/api/clients/"+response.tel).then((res) => {
              axios.post('https://server.readyplayers.net/api/participant/', {
                client_id: response[0].id, 
                competition_id: id
              })
              .then((response) => {
                if (response.status === true) {
                  toggleModal(false, null); 
                }
              }).catch((error) => {
                setMsg("Une erreure s'est produite lors de votre inscription");
              })
            })
          }
        })
      }
    })
    
  }
  function toggleModal (value, id) {
    setIsOpen(value);
    setId(id);
  }
  return (
    <>
      {isOpen && 
        <Modal isOpen={isOpen} toggle={toggleModal} style='mt-[10%] ' >
        <h1 className='font-bold text-2xl mb-3'>Formulaire d'inscription</h1>
        <form >
            <input type="text" name="username" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder="Votre nom d'utilisateur" onChange={onFormChange} value={form.username} /><br />
            <input type="text" name="name" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre nom complet' onChange={onFormChange} value={form.name}/><br />
            <input type="email" name="email" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre adresse Email' onChange={onFormChange} value={form.email} /><br />
            <input type="text" name="tel" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre numéro de téléphone' onChange={onFormChange} value={form.tel} /><br />
            <p>
            <input type="checkbox" required id='confirm' name='confirm' className='m-3' onChange={(e) => setForm((prev) => {return {...prev, confirm: !form.confirm}})}/><label htmlFor="confirm">J'accepte tous <Link to={'/competitions/' + id} className='text-orange'>les termes et conditions </Link> liés à la participation à cette competition.</label>
            </p>
            <input type='submit' active={false}  className='my-3 px-4 py-1 text-white bg-orange rounded' value='Réserver' onClick={onFormSubmit}/>
        </form>
          
        
      </Modal>
      }
      <header className='bg-secondary-bg'>
        <Menu />
      </header>
      <section className='sm:flex items-center justify-around p-5'>
        <img src='../images/Cybermonday-Social-Media-Banner-2.png' alt="" className=' W-[90%] m-auto sm:w-[45%] sm:mx-5'/>
        <div className='bg-secondary-bg rounded p-6 my-3 text-white'>
          <h1 className="font-bold text-2xl text-center">Titre de la competition</h1>
          <h3 className='font-bold text-lg my-2'>Description</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis excepturi consequatur blanditiis accusamus animi minima impedit doloribus fuga placeat alias. Quo a qui quos velit. Nostrum aspernatur illum nam quo!</p>
          <h3 className='font-bold text-lg my-2'>Participants</h3>
          <section className='flex items-center justify-around w[100%] '>
            <div className='w-[40%] text-center' >
              <h3>Participant inscrits</h3>
              <div className='bg-primary-bg rounded w-[100%] text-4xl font-bold text-center p-5'>05</div>
            </div>
            <div className='w-[40%] text-center' >
              <h3>Maximum de Participants</h3>
              <div className='bg-primary-bg rounded w-[100%] text-4xl font-bold text-center p-5'>32</div>
            </div>
          </section>
          <div className='' align='center' >
            <button onClick={()=>toggleModal(true)} className='bg-orange my-5 py-1 px-3 rounded cursor-pointer '>M'inscrire</button>

          </div>

        </div>
      </section>
      <section className=' bg-secondary-bg py-3 '>
        <Newsletter />
      </section>
    </>
  )
}

export default OneCompet