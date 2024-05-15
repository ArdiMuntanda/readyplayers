import { useEffect, useState } from 'react'
import Menu from '../components/Menu'
import Modal from '../components/Modal';
import Newsletter from '../components/Newsletter';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import dayjs from 'dayjs';
import extractDate from '../utils/dateFormat';

function OneCompet() {
  const [participants, setParticipants] = useState([]);
  const [competition, setCompetition] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const [id, setId] = useState(null);
  const [form, setForm] = useState({
    username: '',
    name: '',
    email: '',
    tel: '',
    confirm: false,
  });
  const [msg, setMsg] = useState(""); 
  const {competId}= useParams(); 

  useEffect(() => {
    axios.get('https://server.readyplayers.net/api/competitions/'+competId).then((response) => {
        if(response.data.length != 0) {
            setCompetition(response.data[0]);
        }
    })
    return () => {
      setCompetition({}); 
  }
}, [])

  useEffect(() => {
    const url = 'https://server.readyplayers.net/api/competitions/'+competId+'/participants'
    axios.get(url).then((res) => {
        if(res.data.length != 0) {
          res.data.forEach(element => {
            axios.get('https://server.readyplayers.net/api/clients/'+element.client_id).then((response) => {
                if(response.data.length != 0) {
                    setParticipants((prev) => {
                      return [
                        ...prev, 
                        ...response.data
                      ]
                    });
                }
            })
          })
        }
    })

    return () => {
        setParticipants([]); 
    }
}, [])

  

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
    axios.get("https://server.readyplayers.net/api/clients/tel/"+form.tel).then((response) => {
      if (response.data.length == 1) {
        axios.post('https://server.readyplayers.net/api/competitions/participants/', {
          client_id: response.data[0].id, 
          competition_id: competId
        })
        .then((response) => {
          if (response.data[0].status === true) {
            toggleModal(false, null); 
          }
        }).catch(() => {
          setMsg("Une erreure s'est produite lors de votre inscription");
        })
      } else {
        axios.post("https://server.readyplayers.net/api/clients/", {
          "avatar": null, 
          "username": form.username, 
          "fullname": form.name, 
          "tel": form.tel
        }).then((response) => {
          if(response.data[0] && response.data[0].tel != "") {
            axios.get("https://server.readyplayers.net/api/clients/tel/"+response.tel).then((res) => {
              axios.post('https://server.readyplayers.net/api/competitions/participants/', {
                client_id: res.data[0].id, 
                competition_id: competId
              })
              .then((response) => {
                if (response.data[0].status === true) {
                  toggleModal(false, null); 
                }
              }).catch(() => {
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
            <input type="checkbox" required id='confirm' name='confirm' className='m-3' onChange={() => setForm((prev) => {return {...prev, confirm: !form.confirm}})}/><label htmlFor="confirm">J'accepte tous <Link to={'/competitions/' + id} className='text-orange'>les termes et conditions </Link> liés à la participation à cette competition.</label>
            </p>
            <input type='submit'   className='my-3 px-4 py-1 text-white bg-orange rounded' value='Enregistrer' onClick={onFormSubmit}/>
            {msg != "" && <><br /><p className='text-orange'>{msg}</p></>}
        </form>
          
        
      </Modal>
      }
      <header className='bg-secondary-bg'>
        <Menu />
      </header>
      <section className='sm:flex items-center justify-around p-5'>
        <img src={competition.flyer} alt="" className=' W-[90%] m-auto sm:w-[45%] sm:mx-5'/>
        <div className='bg-secondary-bg rounded p-6 my-3 text-white'>
          <h1 className="font-bold text-2xl text-center">{competition.name}</h1>
          <span className='font-bold text-lg my-2'>Date: </span><span>{extractDate(competition.date)}</span>
          <h3 className='font-bold text-lg my-2'>Description</h3>
          <p>{competition.description}</p>
          <h3 className='font-bold text-lg my-2'>Participants</h3>
          <section className='flex flex-wrap items-center justify-around w[100%] '>
            <div className='w-[40%] text-center mt-2' >
              <h3>Participants inscrits</h3>
              <div className='bg-primary-bg rounded w-[100%] text-4xl font-bold text-center p-5'>{participants.length}</div>
            </div>
            <div className='w-[40%] text-center mt-2' >
              <h3>Participants validés</h3>
              <div className='bg-primary-bg rounded w-[100%] text-4xl font-bold text-center p-5'>{participants.filter(({status}) => status === 1).length}</div>
            </div>
            <div className='w-[40%] text-center mt-2' >
              <h3>Maximum de Participants</h3>
              <div className='bg-primary-bg rounded w-[100%] text-4xl font-bold text-center p-5'>{competition.nbr_participants}</div>
            </div>
          </section>
          {participants.length != 0 &&
            <section>
              <h3 className='font-bold text-lg my-2'>Liste des Participants</h3>
              <ul className='flex flex-wrap'>
                {participants.length != 0 && participants.map(part => <li key={part.id} className='px-5 py-2 bg-primary-bg rounded w-[45%] m-2 text-center'>{part.username != "" ? part.username : part.fullname}</li> )}
              </ul>
            </section>
          }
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

export default OneCompet;