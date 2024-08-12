import React, { useState } from 'react';
import Menu from '../components/Menu';
import { Link, useParams } from 'react-router-dom';
import CompetitionCard from '../components/CompetitionCard';
import axios from 'axios';
import { useEffect } from 'react';
import { createClient } from '@supabase/supabase-js'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import AdminMenu from '../components/AdminMenu';
import CompetDetailsAdmin from '../components/CompetDetailsAdmin';
import dayjs from 'dayjs';
import PrintPage from '../components/PrintPage';
import extractDate from '../utils/dateFormat';
import SearchBar from '../components/SearchBar';

const supabase = createClient('https://kmalcurvhchnsykzxifj.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImttYWxjdXJ2aGNobnN5a3p4aWZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDk3NDk1OTMsImV4cCI6MjAyNTMyNTU5M30.GvcJG06QatLn-I6Y3wI-rYGxEAdrjPnB6YA81LarJu8');

function Admin() {
  const [classements, setClassements] = useState([]);
  const [classementForm, setClassementForm] = useState({
    name: "", 
    game: "", 
    1: "",
    2: "", 
    3: "", 
    4: "", 
    5: "",  
    isOpen: false,
  })
  const [session, setSession] = useState(null)
   const {option} = useParams(); 
   const [consoleName, setConsoleName] = useState("");
   const [isConsoleFormOpen, setIsConsoleForm] = useState(false);  
   const [gameForm, setGameForm] = useState({
    name: "",  
    cover: "",  
    console: "", 
    isOpen: false 
   }
   ); 
   const[Reservations, setReservations] = useState([]);
   const[clients, setClients] = useState([]);
   const [selectedReservation, setSelectedReservation]  = useState(null); 
   const [selectedClient, setSelectedClient]  = useState(null); 
   const [competitionForm , setCompetitionForm] = useState({
    name: '', 
    description: '', 
    game: "", 
    nbr_participants: '', 
    flyer: '', 
    date: '', 
    isOpen: false,
    edit: false 
   })
   const [competitions, setCompetitions] = useState([]); 
   const [selectedCompetition, setSelectedComp] = useState(null); 
   const [consoles, setConsoles] = useState([]);
   const [games, setGames] = useState([]);

   useEffect(() => {
    axios.get('https://server.readyplayers.net/api/games/consoles/').then((response) => {
        if(response.data.length != 0) {
            setConsoles(response.data);
        }
    })

    return () => {
        setConsoles([]); 
    }
   }, [])
   useEffect(() => {
    axios.get('https://server.readyplayers.net/api/rankings/').then((response) => {
        if(response.data.length != 0) {
            setClassements(response.data);
        }
    })

    return () => {
        setConsoles([]); 
    }
   }, [])

   useEffect(() => {
      fetchClients();
    return () => {
        setClients([]); 
    }
}, [])
   useEffect(() => {
      fetchReservations();
    return () => {
        setReservations([]); 
    }
}, [])

   useEffect(() => {
    fetchCompetitions(); 

    return () => {
        setCompetitions([]); 
    }
}, [])
   useEffect(() => {
    axios.get('https://server.readyplayers.net/api/games/').then((response) => {
        if(response.data.length != 0) {
            setGames(response.data);
        }
    })

    return () => {
        setGames([]); 
    }
   }, [])

   useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])
  
  function filterClient(array) {
    if (array == null) {
      fetchClients(); 
    } else {
      setClients(array); 
    }
  }
  function filterCompetition(array) {
    if (array == null) {
      fetchCompetitions(); 
    } else {
      setCompetitions(array); 
    }
  }
  function filteredReservation(array) {
    if (array == null) {
      fetchReservations(); 
    } else {
      setReservations(array); 
    }
  }
    
  function fetchReservations() {
    axios.get('https://server.readyplayers.net/api/reservations/').then((response) => {
      if(response.data.length != 0) {
          setReservations(response.data);
      }
    })
  }
  function fetchClients() {
    axios.get('https://server.readyplayers.net/api/clients/').then((response) => {
      if(response.data.length != 0) {
          setClients(response.data);
      }
    })
  }
    function fetchCompetitions() {
      axios.get('https://server.readyplayers.net/api/competitions/').then((response) => {
        if(response.data.length != 0) {
            setCompetitions(response.data);
        }
      })
    }
   function classementFormSubmit(e) {
    e.preventDefault(); 
    //save the new ranking
    axios.post('https://server.readyplayers.net/api/rankings/', {
      name: classementForm.name,
      game: classementForm.game, 
      classement: JSON.stringify([
        parseInt(classementForm[1]),
        parseInt(classementForm[2]),
        parseInt(classementForm[3]),
        parseInt(classementForm[4]),
        parseInt(classementForm[5]),
      ])
      }
    ).then((result) => {
      console.log(result)
      setClassements((prev) => {
        return [
          ...prev, 
          {
            ...result.data[0], 
            id: null
          }
        ]
      })
    }).catch((error) => console.log(error))
    setGameForm((prev) => {return {...prev, isOpen: false}} )
   }
   function gameFormSubmit(e) {
    e.preventDefault(); 
    //save the new game
    axios.post('https://server.readyplayers.net/api/games/', {
      name: gameForm.name,
      console: gameForm.console, 
        cover: document.querySelector('#cover').files[0]
      }, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    ).then((result) => {
      setGames((prev) => {
        return [
          ...prev, 
          {
            ...result.data[0], 
            id: null
          }
        ]
      })

    }).catch((error) => console.log(error))
    setGameForm((prev) => {return {...prev, isOpen: false}} )
   }
   function consoleFormSubmit(e) {
    e.preventDefault(); 
    //save the new game
    axios.post('https://server.readyplayers.net/api/games/consoles/', {
        name: consoleName,
        icon: document.querySelector('#icon').files[0]
      }, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    )
    setIsConsoleForm(false)
   }
   function onClassementFormChange(e) {
      const {name, value} = e.target; 
      setClassementForm((prev) => {
        return {
          ...prev, 
          [name]: value
        }
      });
      console.log(classementForm) 
   }
   function onGameFormChange(e) {
      const {name, value} = e.target; 
      setGameForm((prev) => {
        return {
          ...prev, 
          [name]: value
        }
      }); 
   }
   function onConsoleFormChange (e) {
    const val = e.target.value; 
    setConsoleName(val)
   }
   function onCompetitionFormChange (e) {
    const {name, value} = e.target; 
    setCompetitionForm((prev) =>{
      return {
        ...prev, 
        [name]: value
      }
    })
   }
   function selectCompet(id) {
    setSelectedComp(id); 
   }
   async function signOut() {
      const { error } = await supabase.auth.signOut()
    }

  function competitionFormSubmit(e) {
    e.preventDefault(); 
    // save the new competition 
    if (competitionForm.edit == false) {
      axios.post('https://server.readyplayers.net/api/competitions/', {
          name: competitionForm.name, 
          description: competitionForm.description, 
          game: competitionForm.game, 
          nbr_participants: competitionForm.nbr_participants, 
          flyer: document.querySelector('#flyer').files[0],
          date: competitionForm.date,  
          price: 0
        }, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      )
      setCompetitionForm((prev) => {
        return {...prev, isOpen: false}
      });
    } else {
      axios.put('https://server.readyplayers.net/api/competitions/'+selectedCompetition, {
          name: competitionForm.name, 
          description: competitionForm.description, 
          game: competitionForm.game, 
          nbr_participants: competitionForm.nbr_participants,
          date: competitionForm.date,  
          price: 0
        }
      ).then((result) => {
        console.log(result.data)
        setCompetitionForm((prev) => {
          return {...prev, isOpen: false, edit: false}
        });
        fetchCompetitions();
      })
    }
    fetchCompetitions(); 
  }

  function editCompetition(competId) {
    const {name, description, game, nbr_participants, date} = competitions.find(({id}) => id === competId);
    const dateObj = new Date(date);
    const [month, day, year] = [
        dateObj.getMonth(),
        dateObj.getDate(),
        dateObj.getFullYear(),
    ];
    setCompetitionForm((prev) => {
      return {
      ...prev, 
      name: name, 
      description: description, 
      game: game, 
      nbr_participants: nbr_participants, 
      date: day + "/"+ (month) + "/"+ year, 
      isOpen: true, 
      edit: competId
    }}) 

  }
  function deleteClient(id) {
    axios.delete("https://server.readyplayers.net/api/clients/"+ id).then(() =>{
      setClients((prev) => prev.filter((client) => client.id !== id));
    }).catch(error=>{
      console.log(error); 
    })
  }
  function deleteCompetition(id) {
    axios.delete("https://server.readyplayers.net/api/competitions/"+ id).then(() =>{
      setCompetitions((prev) => prev.filter((compet) => compet.id !== id));
    }).catch(error=>{
      console.log(error); 
    })
  }

  if (!session) {
    return (<>
      <header className='bg-secondary-bg'>
          <Menu />
      </header>
      <section className='bg-secondary-bg rounded w-[90%] sm:w-[60%] p-6 m-auto my-10 shadow-lg shadow-turquoise'>
        <h1 className='text-white text-2xl font-bold text-center'>Connection</h1>
        <Auth supabaseClient={supabase} appearance={{ theme: ThemeSupa }} 
        providers={[]}
        showLinks={false}
        />
      </section>
    </>
    )
  }
  else {
    return (
      <>
        <header className='bg-secondary-bg'>
          <AdminMenu signOut={signOut} />
        </header>
        <h1 className='text-white text-center my-5 font-bold text-2xl'>Tableau de board</h1>
        <nav className='flex flex-wrap m-4 text-white items-center justify-around no-print'>
          <Link to='/RP-admin/Reservations/' className={`rounded m-2 py-2 px-4 ${option == 'Reservations' ? 'bg-orange' : 'bg-secondary-bg'}`} >Reservations</Link >
          <Link to='/RP-admin/Competitions/' className={`rounded m-2 py-2 px-4 ${option == 'Competitions' ? 'bg-orange' : 'bg-secondary-bg'}`} >Competitions</Link >
          <Link to='/RP-admin/Clients/' className={`rounded m-2 py-2 px-4 ${option == 'Clients' ? 'bg-orange' : 'bg-secondary-bg'}`} >Clients</Link >
          <Link to='/RP-admin/Classements/' className={`rounded m-2 py-2 px-4 ${option == 'Classements' ? 'bg-orange' : 'bg-secondary-bg'}`} >Classements</Link >
          <Link to='/RP-admin/Games/' className={`rounded m-2 py-2 px-4 ${option == 'Games' ? 'bg-orange' : 'bg-secondary-bg'}`} >Games & Consoles</Link >
        </nav>
        <article className='p-5 bg-secondary-bg'>
          {!option && <>
            <h1 className='text-white text-2xl m-auto text-center my-10 font-bold'>Bienvenue !</h1>
          </> }
          {option == 'Reservations' && 
            <>
              <header className='m-auto text-center'>
                <SearchBar text="numéro de téléphone" array={Reservations} arg={["date"]} filtered={filteredReservation} /> 


              </header>

                <h2 className='hidden text-2xl text-center font-bold  my-4 print'>Liste des Réservations</h2>

              <article className='flex flex-row-reverse flex-wrap items-start justify-around'>
                {selectedReservation != null && Reservations.filter((book) => book.id == selectedReservation).map((element) => { return <>
                  <div className='w-[95%] sm:w-[45%] relative text-white bg-primary-bg p-3 rounded mb-3'>
                    <img src="../../images/icons/close.png" alt="icone de fermeture" className='absolute top-3 right-3 h-4 opacity-80 hover:opacity-100 cursor-pointer' onClick={() => setSelectedReservation(null)} />
                    <h3 className='text-white font-bold text-2xl my-5 text-center'>Réservation 1</h3>
                    <p>
                          {clients.filter((item) => item.id == element.client_id).map((client) => <>
                        Nom du Client: <span>{client.fullname}</span><br />
                        Numéro de téléphone: <span>{client.tel}</span><br /><br />
                        </>)}
  
                        Date: <span>{element.date}</span><br />
                        Heure: <span>{element.time}</span><br />
                        durée: <span>{element.duration}</span><br />
  
                        console: <span>{element.console}</span><br /><br />
                    </p>
                  </div>
                </> 
                })
                }
                <table className='text-white border-collapse w-[80%] sm:w-[45%]'>
                    <thead className='font-bold'>
                      <tr>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Numéro</th>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Nom du Client</th>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>numéro de téléphone</th>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Reservations.map((reserv) => {
                        return <tr key={reserv.id} onClick={() => setSelectedReservation(reserv.id)} className='cursor-pointer hover:bg-primary-bg'>
                        <td className='border-line-color border-solid border-[1px] py-1 px-4'>{reserv.id}</td>
                        <td className='border-line-color border-solid border-[1px] py-1 px-4'>{clients.find(({id}) => id === reserv.client_id)?.username}</td>
                        <td className='border-line-color border-solid border-[1px] py-1 px-4'>{clients.find(({id}) => id === reserv.client_id).tel}</td>
                        <td className='border-line-color border-solid border-[1px] py-1 px-4'>{extractDate(reserv.date)}</td>
                        
                      </tr>
                      })}
                      
                    </tbody>
  
                  </table>
                </article>
                {Reservations.length != 0 && <>
                    <div align="center">
                      <PrintPage />
                    </div>
                  </>}         
            </>
          }
          {option == 'Games' && 
            <>
              <header className='flex justify-between items-center sm:w-[75%] m-auto '>
                <h3 className='text-white font-bold text-2xl sm:text-center'>Consoles</h3>
                <button className='bg-turquoise my-5 py-1 px-3 rounded cursor-pointer text-white mx-4' onClick={() => setIsConsoleForm(true)} >Ajouter</button>
              </header>
              <article className='flex flex-row-reverse flex-wrap items-start justify-around'>
                  <form action="" className={` w-[80%] sm:w-[50%] text-white ${!isConsoleFormOpen && 'hidden'}`}>
                    <h3 className='text-white font-bold text-xl'>Ajouter Une console</h3>
                    <input type="text" className='bg-primary-bg rounded p-2 my-2 w-[90%]' name="console"  value={consoleName} placeholder='Nom de la console' onChange={onConsoleFormChange}/><br />
                    <label htmlFor="">Icône: </label><input type="file" name="icon" id='icon' /><br />
                    <button className='bg-orange my-5 py-1 px-3 rounded cursor-pointer text-white ' onClick={consoleFormSubmit}>Ajouter</button>
  
                  </form>
                  <table className='text-white border-collapse w-[80%] sm:w-[45%]'>
                    <thead className='font-bold'>
                      <tr>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Numéro</th>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Console</th>
                      </tr>
                    </thead>
                    <tbody>
                      {consoles.map((console) => <tr key={console.id}>
                        <td  className='border-line-color border-solid border-[1px] py-1 px-4'>{console.id}</td>
                        <td className='border-line-color border-solid border-[1px] py-1 px-4'>{console.name}</td>
                        
                      </tr>
                      )}
                    </tbody>
  
                  </table>
              </article> 
  
              <header className='flex justify-between items-center sm:w-[75%] m-auto'>
                <h3 className='text-white font-bold text-2xl '>Games</h3>
                <button className='bg-turquoise my-5 py-1 px-3 rounded cursor-pointer text-white mx-4' onClick={() => setGameForm((prev) => {return {...prev, isOpen: true}} )}>Ajouter</button>
              </header>
              <article className='flex flex-row-reverse flex-wrap items-start justify-around'>
                  <form action="" className={` w-[80%] sm:w-[50%] text-white ${!gameForm.isOpen && 'hidden'}`}>
                        <h3 className='text-white font-bold text-xl'>Ajouter Un Jeu</h3>
                        <input type="text" className='bg-primary-bg rounded p-2 my-2 w-[90%]' name="name"  value={gameForm.name} placeholder='Nom du jeu' onChange={onGameFormChange}/><br />
                        <label htmlFor="">Couverture: </label><input type="file" id="cover" name="cover" /><br />
                        <label htmlFor="">Console:</label><select name="console" className='bg-primary-bg rounded p-2 my-2 w-[90%]' placeholder='Choisissez la console'  onChange={onGameFormChange}>
                          <option value={null}>Aucune</option>
                          {consoles.map((console) => <option key={console.id} value={console.id}>{console.name}</option>)}
                        </select><br />
                        <button className='bg-orange my-5 py-1 px-3 rounded cursor-pointer text-white ' onClick={gameFormSubmit}>Ajouter</button>
  
                  </form>
              <table className='text-white border-collapse w-[80%] sm:w-[45%]'>
                    <thead className='font-bold'>
                      <tr>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Numéro</th>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Jeu</th>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Console</th>
                      </tr>
                    </thead>
                    <tbody>
                      {games.map((game)=> <tr key={game.id} >
                          <td className='border-line-color border-solid border-[1px] py-1 px-4'>{game.id}</td>
                          <td className='border-line-color border-solid border-[1px] py-1 px-4'>{game.name}</td>
                          <td className='border-line-color border-solid border-[1px] py-1 px-4'>{game.console}</td>
                          
                        </tr>
                      )}
                      
                    </tbody>
  
                  </table>
              </article>       
                    
            </>
          }
          {option == 'Competitions' && <>
            <header className='m-auto text-center flex justify-between items-center'>
              <SearchBar text="Date de competition" array={competitions} arg={["date"]} filtered={filterCompetition} /> 
              <button className='bg-turquoise my-5 py-1 px-3 rounded cursor-pointer text-white mx-4' onClick={() => setCompetitionForm((prev) => {return {...prev, isOpen: true}} )}>Ajouter</button>

            </header>
            <article>
              {selectedCompetition === null 
              ? <>
                {!competitionForm.isOpen ? <>
                <div className='flex flex-wrap justify-around items-center'>
                  {competitions.map((compet) => {
                    return <CompetitionCard id={compet.id} key={compet.id} flyer={compet.flyer} name={compet.name} date={compet.date} select={selectCompet} delete={deleteCompetition} edit={editCompetition} />
                  })}
                </div>
                
              </>
              : <>
                <form action="" className='relative bg-primary-bg rounded w-[90%] sm:w-[80%] p-5 m-auto'>
                  <img src="../../images/icons/close.png" alt="icone de fermeture" className='absolute top-3 right-3 h-4 opacity-80 hover:opacity-100 cursor-pointer' onClick={() => setCompetitionForm((prev) => {return {...prev, isOpen: false}})} />
                  <h3 className='text-white text-2xl text-center font-bold '>{competitionForm.edit != false ? "Modifier la competition ": "Nouvelle Competition"}</h3>
                  <div className='mt-2 text-white'>
                    <label htmlFor="" className='text-sm opacity-70'>Nom de la competition</label><br />
                    <input type="text" name="name"  className='bg-secondary-bg rounded p-2 my-2 w-[90%]' value={competitionForm.name} placeholder='Nom de la competition' onChange={onCompetitionFormChange}/>
                  </div>
                  <div className='mt-2 text-white'>
                    <label htmlFor="" className='text-sm text-white opacity-70'>Description</label><br />

                    <textarea name="description" id="" cols="30" className='bg-secondary-bg rounded p-2 my-2 w-[90%] h-30' value={competitionForm.description} onChange={onCompetitionFormChange}>Description du tournoi</textarea><br />
                  </div>
                  <div className='text-white'>
                    <label htmlFor="" className='opacity-70'>Jeu</label><br />
                    <select name="game" className='bg-secondary-bg rounded p-2 my-2 w-[90%]' placeholder='Choisissez le jeu'  onChange={onCompetitionFormChange}>
                          {games.map((game) => <option key={game.id} value={game.id}>{game.name}</option>)}
                      </select><br />
                  </div>
                  <div className='mt-2 text-white'>
                    <label htmlFor="" className='text-sm opacity-70'>Nombre de participants</label><br />
                    <input type="number" name="nbr_participants" id="" className='bg-secondary-bg rounded p-2 my-2 w-[90%]' value={competitionForm.nbr_participants} placeholder='Nombre de participants' onChange={onCompetitionFormChange}/>
                  </div>
                  { competitionForm.edit == false && 
                  <div className='mt-2 text-white'>
                    <label htmlFor="" className='text-sm opacity-70'>Flyer </label><br />
                    <input type="file" name="flyer" id='flyer' /><br />                  
                  </div>

                  }
                  <div className='mt-2 text-white'>
                    <label htmlFor="" className='text-sm opacity-70'>Date</label><br />
                    <input type="date" name="date" id="" className='bg-secondary-bg rounded p-2 my-2 w-[90%]' value={competitionForm.date} placeholder='Date de competition' onChange={onCompetitionFormChange}/>
                  </div>
                  <div className='mt-2 text-white'>
                    <input type='submit' value='Enregistrer' className='bg-turquoise my-5 py-1 px-3 rounded  text-white  hover:opacity-70 cursor-pointer'  onClick={competitionFormSubmit}/>
                  </div>
                  
                </form>
              </>
              }
              </> 
              : <>
                  <div className='w-[95%] sm:w-[70%] relative text-white bg-primary-bg p-6 rounded mb-3 mx-auto'>
                    <img src="../../images/icons/close.png" alt="icone de fermeture" className='absolute top-3 right-3 h-4 opacity-80 hover:opacity-100 cursor-pointer' onClick={() => setSelectedComp (null)} />
                    {competitions.length != 0 && competitions.filter(({id}) => id === selectedCompetition).map((comp) => {
                      return <CompetDetailsAdmin key={comp.id} id={comp.id} name={comp.name} description={comp.description} date={comp.date} nbr_participants={comp.nbr_participants} select={selectCompet} />

                    }
                    )}
                  </div>
              </>}
            </article>
                 
          </> }
          {option == 'Clients' && 
            <>
              <header className='m-auto text-center'>
                <SearchBar text="Numéro de téléphone" array={clients} arg={["tel"]} filtered={filterClient} /> 

              </header>

                <h2 className='hidden text-2xl text-center font-bold  my-4 print'>Liste des Clients</h2>

              <article className='flex flex-row-reverse flex-wrap items-start justify-around'>
                {selectedClient != null && clients.filter(({id}) => id === selectedClient).map(client => {
                  return <>
                  <div key={client.id} className='w-[95%] sm:w-[70%] relative text-white bg-primary-bg p-3 rounded mb-3 no-print'>
                    <img src="../../images/icons/close.png" alt="icone de fermeture" className='absolute top-3 right-3 h-4 opacity-80 hover:opacity-100 cursor-pointer' onClick={() => setSelectedClient(null)} />
                    <h3 className='text-white font-bold text-2xl my-5 text-center'>{client.fullname}</h3>
                    <p>
                        username: <span>{client.username != "" ? client.username : client.fullname}</span><br />
                        Numéro de téléphone: <span>{client.tel}</span><br /><br />
  
                        Date d'enregistrement: <span>{extractDate(client.moment)}</span><br />
                    </p>
                  </div>
                </>
                }) }
                
                <table className='text-white border-collapse w-[80%] sm:w-[70%]' >
                    <thead className='font-bold'>
                      <tr>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Numéro</th>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Nom du Client</th>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>numéro de téléphone</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clients.map((client) => {
                        return <tr key={client.id}  className='cursor-pointer hover:bg-primary-bg'>
                        <td onClick={() => setSelectedClient(client.id)} className='border-line-color border-solid border-[1px] py-1 px-4'>{client.id}</td>
                        <td onClick={() => setSelectedClient(client.id)} className='border-line-color border-solid border-[1px] py-1 px-4'>{client.username != "" ? client.username : client.fullname}</td>
                        <td onClick={() => setSelectedClient(client.id)} className='border-line-color border-solid border-[1px] py-1 px-4'>{client.tel}</td>
                        <td className='border-line-color border-solid border-[1px] py-1 px-4'>
                          <img src="../../images/icons/delete.png" alt="delete icon" onClick={() => deleteClient(client.id)} className='mx-1 w-4'/>
                        </td>
                        
                      </tr>
                      })}
                      
                    </tbody>
  
                  </table>
                </article>         
                  {clients.length != 0 && <>
                    <div align="center">
                      <PrintPage />
                    </div>
                  </>}
            </>
          }
          {option == 'Classements' && <>
            <header className='flex justify-between items-center sm:w-[75%] m-auto'>
                <h3 className='text-white font-bold text-2xl '>Classements</h3>
                <button className='bg-turquoise my-5 py-1 px-3 rounded cursor-pointer text-white mx-4' onClick={() => setClassementForm((prev) => {return {...prev, isOpen: true}} )}>Ajouter</button>
              </header>
              <article className='flex flex-row-reverse flex-wrap items-start justify-around'>
                  <form action="" className={` w-[80%] sm:w-[50%] text-white ${!classementForm.isOpen && 'hidden'}`}>
                        <h3 className='text-white font-bold text-xl'>Ajouter Un Classement</h3>
                        <input type="text" className='bg-primary-bg rounded p-2 my-2 w-[90%]' name="name"  value={classementForm.name} placeholder='Nom du Classement' onChange={onClassementFormChange}/><br />

                        <label htmlFor="">Jeu:</label><br /><select name="game" className='bg-primary-bg rounded p-2 mb-3 w-[90%]' placeholder='Choisissez le jeu'  onChange={onClassementFormChange}>
                          <option value={null}>Aucun</option>
                          {games.map((game) => <option key={game.id} value={game.id}>{game.name}</option>)}
                        </select><br />

                        <label htmlFor="">1: </label><select name="1" className='bg-primary-bg rounded p-2 my-2 w-[87%]' placeholder='Choisissez le joueur'  onChange={onClassementFormChange}>
                          <option value={null}>Aucun</option>
                          {clients.map((client) => <option key={client.id} value={client.id}>{client.username != "" ? client.username : client.fullname}</option>)}
                        </select><br />

                        <label htmlFor="">2: </label><select name="2" className='bg-primary-bg rounded p-2 my-2 w-[87%]' placeholder='Choisissez le joueur'  onChange={onClassementFormChange}>
                          <option value={null}>Aucun</option>
                          {clients.map((client) => <option key={client.id} value={client.id}>{client.username != "" ? client.username : client.fullname}</option>)}
                        </select><br />

                        <label htmlFor="">3: </label><select name="3" className='bg-primary-bg rounded p-2 my-2 w-[87%]' placeholder='Choisissez le joueur'  onChange={onClassementFormChange}>
                        <option value={null}>Aucun</option>
                          {clients.map((client) => <option key={client.id} value={client.id}>{client.username != "" ? client.username : client.fullname}</option>)}
                        </select><br />

                        <label htmlFor="">4: </label><select name="4" className='bg-primary-bg rounded p-2 my-2 w-[87%]' placeholder='Choisissez le joueur'  onChange={onClassementFormChange}>
                          <option value={null}>Aucun</option>
                          {clients.map((client) => <option key={client.id} value={client.id}>{client.username != "" ? client.username : client.fullname}</option>)}
                        </select><br />

                        <label htmlFor="">5: </label>
                        <select name="5" className='bg-primary-bg rounded p-2 my-2 w-[87%]' placeholder='Choisissez le joueur'  onChange={onClassementFormChange}>
                          <option value={null}>Aucun</option>
                          {clients.map((client) => <option key={client.id} value={client.id}>{client.username != "" ? client.username : client.fullname}</option>)}
                        </select><br />

                        <button className='bg-orange my-5 py-1 px-3 rounded cursor-pointer text-white ' onClick={classementFormSubmit}>Enregistrer</button>
  
                  </form>
              <table className='text-white border-collapse w-[80%] sm:w-[45%]'>
                    <thead className='font-bold'>
                      <tr>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Nom</th>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Jeu</th>
                        <th className='border-line-color border-solid border-[1px] py-1 px-4'>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {classements.map((classement)=> <tr key={classement.id} >
                          <td className='border-line-color border-solid border-[1px] py-1 px-4'>{classement.name}</td>
                          <td className='border-line-color border-solid border-[1px] py-1 px-4'>{games.find(({id}) => id === classement.game)?.name}</td>
                          <td className='border-line-color border-solid border-[1px] py-1 px-4'>{extractDate(classement.moment)}</td>
                          
                        </tr>
                      )}
                      
                    </tbody>
  
                  </table>
              </article>       
          </>}
        </article>
      </>
    )
  }
  
}

export default Admin