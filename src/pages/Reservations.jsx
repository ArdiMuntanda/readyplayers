import React, { useEffect, useState } from 'react'
import Menu from '../components/Menu'
import Title from '../components/Title'
import { Link } from 'react-router-dom'
import axios from 'axios';

function Reservations() {
  const [consoles, setConsoles] = useState([]);
  const [client, setClient] = useState({});
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({
    username: "", 
    email: "", 
    tel: "", 
    scale: "",
    console: '', 
    duration: 0, 
    date: "", 
    time: "",
  })

  useEffect(() => {
    axios.get('https://server.readyplayers.net/api/games/consoles/').then((response) => {
        console.log(response.data)
        if(response.data.length != 0) {
          console.log(response.data)
          setConsoles(response.data);
        }
    })

    return () => {
        setConsoles([]); 
    }
  }, [])

  function onValueChange(e) {
    const {name, value} = e.target; 
    setForm((prev) => {
      return {
        ... form, 
        [name]: value
      }
    })
  }
  function reservationSubmit(e) {
    e.preventDefault(); 
    axios.get('https://server.readyplayers.net/api/clients/'+form.tel).then((response) => {
        setClient(response.data); 
        if(client.length == 0) {
          axios.post("https://server.readyplayers.net/api/clients/", {
            "avatar": "", 
            "username": form.username, 
            "fullname": form.username, 
            "tel": form.tel
          }).then((res) => {
            axios.get('https://server.readyplayers.net/api/clients/'+formtel).then((result) => {
              if (result.data.length != 0) {
                setClient(result.data);
              }
            })
          })
        } 
        console.log(client[0].id);
        axios.post('https://server.readyplayers.net/api/reservations/', {
          ...form, 
          client_id: client[0].id,
          type: form.scale, 
          started_at: "",
          players:[],
          tv_spot: ""
        })
    })
  }

  return (
    <>
      <header className='bg-secondary-bg'>
        <Menu />
      </header>
      <section className='py-5'>
        <img src="../images/reservation.svg" alt="" className='hidden sm:block w-[50%] m-auto my-3'/>
        <form action="" className='bg-secondary-bg w-[90%] sm:w-[70%] rounded px-6 py-8 text-white m-auto '>
          <h1 className='text-2xl font-bold mb-3 text-center'>Formulaire de Reservation</h1>
          <fieldset>
            <h3 className='font-bold'>identité du client</h3>
            <input type="text" name="username" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder="Votre nom d'utilisateur" value={form.username} onChange={onValueChange}/>
            <input type="email" name="email"  className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre adresse Email' value={form.email} onChange={onValueChange}/>
            <input type="text" name="tel"  className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre numéro de téléphone' value={form.tel} onChange={onValueChange}/>
          </fieldset>

          <fieldset>
            <h3 className='font-bold my-3'>Type de réservation</h3>
            <p className='ml-3'>
              Echelle de réservation <br />
              <input type="radio" name="scale" id="partial" value="partial" onChange={onValueChange} /> <label htmlFor="partial">Réserver une place</label><br />
              <input type="radio" name="scale" id="complete" value="complete" onChange={onValueChange} /> <label htmlFor="complete">Réserver la salle entière</label><br /><br />
            </p>
            <p className={`ml-3 ${form.scale == "complete" && 'hidden'}`}>
              Type de tarification <br />
              <input type="radio" name="tarification" id="heure" onChange={onValueChange} value='heure'/> <label htmlFor="heure">Réserver par heure</label><br />
              <input type="radio" name="tarification" id="partie" onChange={onValueChange} value={'partie'}/> <label htmlFor="partie">Réserver par partie</label><br />
              <input type="radio" name="tarification" id="journee" onChange={onValueChange} value='journée' /> <label htmlFor="journee">Réserver par Journée</label><br /><br />
            </p>
          </fieldset>
          <fieldset>
            <h3 className='font-bold mb-3'>infomation de réservation</h3>
            <div className={`mb-2 ${form.tarification == "journée" || form.scale == "complete" && 'hidden'}`}>
              <label >Console</label><br />
              <select name="console" value={form.console} id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' onChange={onValueChange}>
                <option value={null} >Aucune</option>
                {consoles.map(console => <option key={console.id} value={console.id}>{console.name}</option>)}
              </select>
              
            </div>
            <div className={`mb-2 ${form.tarification == "journée" || form.scale == "complete" && 'hidden'}`}>
              <label >Durée de la session (en heure)</label><br />
              <input type="number" min={1} step={1} name="duration" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder="Durée en heure" value={form.duration} onChange={onValueChange}/>
            </div>
            <div className='mb-2'>
              <label >Date</label><br />
              <input type="date" name="date" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre adresse Email' value={form.date} onChange={onValueChange}/>
            </div>
            <div className="mb-2">
              <label >Heure</label><br />
              <input type="time" name="time" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre numéro de téléphone' value={form.time} onChange={onValueChange}/>

            </div>
          </fieldset>
          <div className='text-left my-5'>
          <button to='/reservations/' className='my-10 px-4 py-1 text-white bg-orange rounded hover:opacity-75' onClick={reservationSubmit}>Réserver</button>

        </div>
          {msg != '' && <><br /><span className=''>{msg}</span></>}
        </form>
      </section>
      {/* <section className='bg-secondary-bg py-3'>
        <Title>Résumé de la réservation</Title>
        <div className='bg-primary-bg rounded w-[90%] sm:w-[70%] flex p-5 m-auto items-center'>
          <div className=' w-[40%] h-[100%] bg-secondary-bg border-solid border-line-color border-[2px] p-2 mr-4' >
            <img src="../images/playstation.png" alt="" className='w-[100%] h-[100%] '/>
          </div>
          <div className=''>
            <ul className='text-white my-3 '>
              <li>Nom d'utilisateur: <span className='font-bold'></span></li>
              <li>Numéro de téléphone: <span className='font-bold'></span></li>
              <li>Type de réservation: <span className='font-bold'></span></li>
              <li>Date: <span className='font-bold'></span></li>
              <li>Durée: <span className='font-bold'></span></li>
              <li>heure:<span className='font-bold'></span></li>
            </ul>
            <div className='border-[2px] border-solid border-line-color text-center text-white'>
              <h3>Prix à payer</h3>
              <div className=' font-bold text-4xl '>
                10 000 <span className='text-white opacity-80 text-2xl'>Fc</span>
              </div>
            </div>

          </div>
        </div>
        <div className='text-center my-5'>
          <Link to='/reservations/' className='m-10 px-4 py-1 text-white bg-turquoise rounded'>Confirmer</Link>

        </div>
      </section> */}
      <section className='bg-secondary-bg p-3 text-white  '>
        <div className='sm:w-[70%] m-auto bg-primary-bg rounded p-4'>
          <Title>Attention</Title>
          <p className='text-center sm:text-left'>Pour tout changement lié à votre réservation , veuillez nous contacter et nous le faire savoir dans les plus brève délai.</p>
          
        </div>
        
      </section>
    </>
  )
}

export default Reservations