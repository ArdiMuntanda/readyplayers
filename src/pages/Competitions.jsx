import React, { useState } from 'react'
import Menu from '../components/Menu'
import CompertUnit2 from '../components/CompetUnit2'
import Title from '../components/Title'
import HebdoRanking from '../components/HebdoRanking'
import { Link } from 'react-router-dom'
import Modal from '../components/Modal'
import axios from 'axios'
import { useEffect } from 'react'
import dayjs from 'dayjs'

function Competitions() {
  const [filter, setFilter] = useState('');
  const [max, setMax] = useState(6); 
  const [competitions, setCompetitions] = useState([])
  const [filteredCompetitions, setFilteredCompetitions] = useState([])
  
  const [games, setGames] = useState([]);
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

  useEffect(() => {
    fetchCompetitions();
    return () => {
        setCompetitions([]); 
    }
}, [max])

  useEffect(() => {
    axios.get('https://server.readyplayers.net/api/games/').then((res) => {
        if(res.data.length != 0) {
            console.log(res.data)
            setGames(res.data.filter((game) => game.console != null));
        }
    })

    return () => {
        setGames([]); 
    }
  }, [])

  useEffect(() => {
    switch (filter) {
      case 'En cours':
        setFilteredCompetitions(competitions.filter(({date}) => Date.parse(date) == Date.now()))
        break;
      case 'A venir':
        setFilteredCompetitions(competitions.filter(({date}) => Date.parse(date) > Date.now()))
        break;
      case 'Ancienne':
        setFilteredCompetitions(competitions.filter(({date}) => Date.parse(date) < Date.now()))
        break;
    
      default:
        setFilteredCompetitions(competitions);
        break;
    }

  }, [filter, competitions])

  function fetchCompetitions() {
    axios.get('https://server.readyplayers.net/api/competitions/n/'+ max).then((response) => {
        if(response.data.length != 0) {
            setCompetitions(response.data);
        }
    })
  }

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
        console.log(response.data[0].id)
        axios.post('https://server.readyplayers.net/api/competitions/participants/', {
          client_id: response.data[0].id, 
          competition_id: id
        })
        .then((response) => {
          if (response.data[0].status === true) {
            toggleModal(false, null); 
          }
        }).catch(() => {
          setMsg("Une erreure s'est produite lors de votre inscription");
        })
      } else {
        console.log(response.data[0].id)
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
                competition_id: id
              })
              .then((response) => {
                if (response.data[0].status) {
                  setMsg("Vous êtes inscrit");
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
  function updateMax() {
    if (max == competitions.length) {
      setMax(max + 6);
    } else {
      setMax(max - 6); 
    }
  }

  function onFilterClick(value) {
    setFilter(value); 
  }
  return (
    <>
      {isOpen && 
        <Modal isOpen={isOpen} toggle={toggleModal} style='mt-[120vh]'>
          <h1 className='font-bold text-2xl mb-3'>Formulaire d'inscription</h1>
          <form >
            <input type="text" name="username" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder="Votre nom d'utilisateur" onChange={onFormChange} value={form.username} /><br />
            <input type="text" name="name" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre nom complet' onChange={onFormChange} value={form.name}/><br />
            <input type="email" name="email" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre adresse Email' onChange={onFormChange} value={form.email} /><br />
            <input type="text" name="tel" id="" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Votre numéro de téléphone' onChange={onFormChange} value={form.tel} /><br />
            <p>
            <input type="checkbox" required id='confirm' name='confirm' className='m-3' onChange={() => setForm((prev) => {return {...prev, confirm: !form.confirm}})}/><label htmlFor="confirm">J'accepte tous <Link to={'/competitions/' + id} className='text-orange'>les termes et conditions </Link> liés à la participation à cette competition.</label>
            </p>
            <input type='submit'  className='my-3 px-4 py-1 text-white bg-orange rounded cursor-pointer hover:opacity-70 ' value='Enregistrer' onClick={onFormSubmit}/>
            {msg != "" && <><br /><span>{msg}</span></>}
          </form>
          
        </Modal>
      }
      <header className='bg-secondary-bg'>
        <Menu />
      </header>
      <section className=' flex  flex-col sm:flex-row items-center justify-around py-5 my-20'>
        <img src="../images/Competition.svg" alt="" className=' w-[85%] sm:w-[55%] mb-4 mx-auto'/>
        <div className='text-white m-auto w-[85%] sm:w-[40%] text-center sm:text-left'>
          <h1 className='text-4xl font-bold'>Competissez sur vos jeux Favoris</h1>
          <p><br />Vivez la concurrence intense de nos competitions de chaque semaine, de nos plus grands evenements et défendez votre place dans les classements des meilleurs joueur des différents jeux.</p>
        </div>
      </section>
      <section className='bg-secondary-bg py-3 '>
        <Title>Nos Competitions</Title>
        <nav className='flex flex-wrap items-center justify-around sm:w-[70%] m-auto '>
          <div className={`py-2 px-4 m-3 rounded text-white opacity-80 cursor-pointer ${filter == '' ? "bg-turquoise" : "bg-primary-bg"}`} onClick={() => onFilterClick('')}>Toutes</div>
          <div className={`py-2 px-4 m-3 rounded text-white opacity-80 cursor-pointer ${filter == 'A venir' ? "bg-turquoise" : "bg-primary-bg"}`} onClick={() => onFilterClick('A venir')}>A venir</div>
          <div className={`py-2 px-4 m-3 rounded text-white opacity-80 cursor-pointer ${filter == 'En cours' ? "bg-turquoise" : "bg-primary-bg"}`} onClick={() => onFilterClick('En cours')}>En cours</div>
          <div className={`py-2 px-4 m-3 rounded text-white opacity-80 cursor-pointer ${filter == 'Ancienne' ? "bg-turquoise" : "bg-primary-bg"}`} onClick={() => onFilterClick('Ancienne')}>Ancienne</div>
        </nav>
        <div className='flex flex-wrap items-center justify-around p-1 sm:p-8 pt-0'>
          {filteredCompetitions.length === 0 ? 
            <p className='text-white text-xl h-[20vh]'>Aucune Competition n'a été trouvée ...</p>
          : filteredCompetitions.map((compet) => {
            return <CompertUnit2 id={compet.id} key={compet.id} name={compet.name} cover={compet.flyer} date={compet.date} openForm={toggleModal} />
          })}
          </div>
        <div className='text-center my-5'>
          <button className='m-10  px-4 py-1 text-white bg-turquoise rounded' onClick={updateMax} >{competitions.length == max ? 'Voir plus' : "Voir moins"}</button>
        </div>
      </section>
      <HebdoRanking />
      <section className='bg-secondary-bg py-3'>
        <div className='bg-turquoise w-[95%] sm:w-[70%] p-5 my-5 mx-auto rounded'>
          <h2 className='text-white text-2xl font-bold  my-4 '>Vous voulez participer aux classements hebdomadaires ?</h2>
     
            <p className='text-secondary-bg text-sm text-justif'>Participez aux competitions de vos jeux favoris chaque semaine pour défendre votre place sur les classements hebdomadaires.</p>
            <p className='text-secondary-bg text-sm text-justif'>Chaque classement est enregistré, donc si vous êtes un ancien champion vous pourrez toujours consulter les anciens classements pour voir votre apparition. Mais les classement son mis à jour chaque semaine alors participez le plus souvent possible pour êtes plus visible.</p><br />
              
          </div>     
      </section>
    </>
  )
}

export default Competitions