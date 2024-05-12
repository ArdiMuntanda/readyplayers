import React from 'react'
import Menu from '../components/Menu'
import { Link } from 'react-router-dom'
import Newsletter from '../components/Newsletter'
import CompetUnit from '../components/CompetUnit'
import RankElement from '../components/RankElement'
import RankCard from '../components/RankCard'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'; 
import HebdoRanking from '../components/HebdoRanking'
import GameCard from '../components/GameCard';

function Home() {
    const [consoles, setConsoles] = useState([]); 
    const [games, setGames] = useState([]);
    const [maxGames, setMaxGames] = useState(6)
    const [boardGames, setBoardGames] = useState([]); 
    const [competitions, setCompetitions] = useState([]); 
    const [currentCompet, setCurrentCompet] = useState(0);
    
    function previousCompet() {
        if (currentCompet == 0) setCurrentCompet(competitions.length -1);
        else setCurrentCompet(currentCompet-1);
    }
    function nextCompet() {
        if (currentCompet == competitions.length -1) setCurrentCompet(0);
        else setCurrentCompet(currentCompet+1);
    }
    function truncateString(str, num) {
        if (str.length > num) {
            return str.slice(0, num) + "...";
        } else {
            return str;
        }
    }
    useEffect(() => {
        axios.get('https://server.readyplayers.net/api/games/consoles/').then((response) => {
            console.log(response.data)
            if(response.data.length != 0) {
                setConsoles(response.data);
            }
        })

        return () => {
            setConsoles([]); 
        }
    }, [])
    useEffect(() => {
        axios.get('https://server.readyplayers.net/api/games/n/'+maxGames).then((res) => {
            if(res.data.length != 0) {
                console.log(res.data)
                setGames(res.data.filter((game) => game.console != null));
            }
        })

        return () => {
            setGames([]); 
        }
    }, [maxGames])
    useEffect(() => {
        axios.get('https://server.readyplayers.net/api/games/boardgames').then((response) => {
            if(response.length != 0) {
                setBoardGames(response.data);
            }
        })

        return () => {
            setBoardGames([]); 
        }
    }, [])
    useEffect(() => {
        axios.get('https://server.readyplayers.net/api/competitions/').then((response) => {
            console.log(response.data)
            if(response.data.length != 0) {
                setCompetitions(response.data);
            }
        })
    
        return () => {
            setCompetitions([]); 
        }
    }, [])

    function updateMaxGames() {
        if (games.length < maxGames) {
            setMaxGames(prev => prev - 6)
        } else {
            setMaxGames(prev => prev + 6)
        }
    }
  return (
    <>
    <header className='w-100'>
        <Menu />
        <section className='block sm:flex items-center justify-evenly w-[100%] sm:h-[90vh] pb-5 '>
            <div className='w-[100%] sm:w-6/12 '>
                <div className='relative w-[100%] h-[50vh] sm:h-[80vh] sm:ml-4'>
                    <img src="../images/2.png" alt="cover image" className='absolute top-0 left-[20%]  h-[30%] sm:h-[25] -rotate-12 '/>
                    <img src="../images/3.png" alt="cover image" className='absolute right-[10%] bottom-[10%] h-[30%] sm:h-[25] rotate-12'/>


                    <img src="../images/scrabble v.png" alt="cover image" className='absolute left-[35%] bottom-[32%]  h-[17%] sm:h-[15%] -rotate-45 '/>
                    <img src="../images/scrabble w.png" alt="cover image" className='absolute right-[10%] top-[25%] h-[17%] sm:h-[15%] rotate-90'/>
                    <img src="../images/scrabble A.png" alt="cover image" className='absolute top-[10%] left-[30%]   h-[17%] sm:h-[15%]'/>

                    <img src="../images/pad.png" alt="cover image" className='absolute bottom-[50%] translate-y-[50%] w-[100%] '/>

                    <img src="../images/1.png" alt="cover image" className='absolute left-[25%] bottom-[20%]  h-[30%] sm:h-[25] -rotate-12 '/>
                </div>

            </div>
            <article className=' sm:w-1/2 h-auto text-center sm:text-left '>
                <h1 className='px-10 py-2 text-white text-4xl sm:text-5xl font-bold'>Jouez et Compétissez à l’infini.</h1>
                <p className='text-white px-10 pb-5'>Venez vivre une expérience unique et variée dans votre espace de jeux avec la diversité de nos produits: PS5, XBOX Serie X, PS4 et Nitendo Switch, Simulateurs de Courses G29 et Casque réalité virtuelle Meta Quest 2, Billard, Tennis de table, Hockey sur table, Scrabble, Monopoly, Echecs, Poker, Risk, … <br />
                </p>
                <Link to='/reservations/' className='m-10 px-4 py-1 text-white bg-turquoise rounded'>Reservez</Link>
            </article>
        </section>
    </header>
    <section className=' bg-secondary-bg py-3'>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Nous vous offrons </h2>
        <div className='flex flex-wrap justify-center items-center mb-8'>
            <div className=' w-[85%] sm:w-[20%] sm:min-w-44 h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-5 overflow-hidden'>
                <img src="../images/jeux-de-societe.png" alt="" className='h-[20vh] sm:h-[25vh] m-auto'/>
                <h3 className='font-bold text-lg'>Un Lieu de divertissement</h3>
                <p>Un espace convivial pour vous amuser en groupe avec vos amis et/ou votre famille.</p>
            </div>
            <div className='w-[85%] sm:w-[20%] sm:min-w-44 h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-5 overflow-hidden'>
                <img src="../images/podium.png" alt="" className='h-[20vh] sm:h-[25vh] m-auto p-4'/>
                <h3 className='font-bold text-lg'>Lieu de compétition</h3>
                <p>Compétissez dans divers tournois et gagnez des prix en tout genre.</p>
            </div>
            <div className='w-[85%] sm:w-[20%] sm:min-w-44 h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-5 overflow-hidden'>
                <img src="../images/communaute.png" alt="" className='h-[20vh] sm:h-[25vh] m-auto p-4'/>
                <h3 className='font-bold text-lg'>Un Lieu pour Socialiser entre gamer</h3>
                <p>Faites partie de la communauté de jeux vidéo , et de passionné de jeux de societé divers.</p>
            </div>
            <div className='w-[85%] sm:w-[20%] sm:min-w-44 h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-5 overflow-hidden'>
                <img src="../images/buy games.png" alt="" className='h-[20vh] sm:h-[25vh] m-auto p-1'/>
                <h3 className='font-bold text-lg'>Une centrale d’achat et de location de jeux</h3>
                <p>Passez vos commandes et faites vous livrer des jeux et accessoires de gaming.</p>
            </div>

        </div>
    </section>
    <section>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Nos Consoles</h2>
        <article className='flex flex-wrap justify-center items-center'>
            {consoles.length != 0 ? consoles.map((console) => {
                return <div key={console.id} className='w-[40%] sm:w-[20%] shadow-md shadow-turquoise bg-secondary-bg rounded p-3 text-white text-center m-3 sm:m-10'>
                        <img src={console.icon} alt="console icon" className='h-[15vh] sm:h-[20vh] p-3 m-auto'/>
                        <h3 className='font-bold text-lg'>{console.name}</h3>
                    </div>
                })
                : <p className='text-white text-xl h-[20vh]'>Aucune console n'a été trouvée ...</p>
            }
        </article>

    </section>
    <section className='text-center my-8'>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Nos Jeux les plus populaires</h2>
        <article className='flex flex-wrap justify-around items-center pb-8'>
        {games.length != 0 ? games.map((game,index) =>{
            const console = consoles.find(({id})=> id === game.console).name;
            return <GameCard key={index} game={game.name} cover={game.cover} console={console && console} />
            })
        : <p className='text-white text-xl h-[20vh]'>Aucun jeux n'as été trouvé ...</p>
        }
        </article>
        <button onClick={updateMaxGames} className='m-10 px-4 py-1 text-white bg-turquoise rounded'>{games.length < maxGames ? "Voir Moins" : "Voir plus"}</button>
    </section>
    <section className='py-3'>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Nos Jeux de société</h2>
        <article className='flex flex-wrap justify-center items-center'>
            {boardGames.length != 0 ? boardGames.map((boardGame) => <div key={boardGame.id} className='w-[40%] sm:w-[20%] shadow-md shadow-turquoise bg-secondary-bg rounded p-3 text-white text-center m-3 sm:m-10'>
                    <img src={boardGame.cover} alt="" className='h-[15vh] sm:h-[20vh] m-auto'/>
                    <h3 className='font-bold text-lg'>{boardGame.name}</h3>
                </div>)
            : <p className='text-white text-xl h-[20vh]'>Aucun Jeux de société n'a été trouvé ...</p>
            }
        </article>
    </section>
    <section className=' bg-secondary-bg py-6 px-1 '>
    <h2 className='text-white text-2xl text-center font-bold  my-4'>Nos compétitions en cours</h2>
    <article className=' w-[100%]  h-[65vh] sm:h-[75vh] text-white  flex justify-between items-center'>
        {competitions.length === 0 ? <p className='text-white text-xl text-center w-[100%]'>Aucune Competition n'a été trouvée ...</p>
        : <>
            <div className='bg-primary-bg p-2 sm:p-3.5 sm:w-15 rounded  h-15 hover:opacity-80 cursor-pointer' onClick={previousCompet} > <img src="../images/icons/previous.png" alt="previous button" className='w-4' /> </div>

                <div className='relative w-[85%] h-[100%] overflow-hidden'>
                <div className={`flex md:hidden transition   ease-out duration-40 items-center justify-around  h-[100%] `} style={{
                    width: `${competitions.length * 100}%`, 
                    transform: `translateX(${-currentCompet*( 100 / competitions.length)}%)`
                }}>  
                
                {competitions.map((compet) => {
                    return <CompetUnit key={compet.id} competId={compet.id} name={compet.name} cover={compet.flyer}  date={compet.date} />
                }
                )}
                </div>
                <div className={` transition hidden md:flex ease-out duration-40 items-center justify-around  h-[100%] `} style={{
                    width: `${competitions.length * 50}%`,
                    transform: `translateX(${-currentCompet*( 100 / competitions.length)}%)`
                }}>  
                
                {competitions.map((compet) => {
                    return <CompetUnit key={compet.id} competId={compet.id} name={compet.name} cover={compet.flyer}  date={compet.date} />
                }
                )}
                </div>
            </div>
            <div className='bg-primary-bg p-2 sm:p-3.5 sm:w-15 rounded  h-15 hover:opacity-80 cursor-pointer' onClick={nextCompet}> <img src="../images/icons/next.png" alt="next button" className='w-4'/> </div>
        </>}
            
    </article>
        
        
        
    </section>
    <HebdoRanking />
    <section className=' bg-secondary-bg py-3 '>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Localisation</h2>
        <div className="sm:flex items-center justify-around margin-auto mb-8">
            <img src="../images/location.jpeg" alt="" className='w-[80%] sm:w-[40%]   m-auto border-[2px] border-line-color border-solid p-2 '/>
            <p className='sm:w-[40%] text-center sm:text-left mt-3 text-white'>
                Commune de Mont Ngafula, Avenue Congo N 23 <br />
                Réference Arrêt LIYOLO sur bypass <br /><br />
            <Link to='/reservations/' className=' px-4 py-1 text-white bg-turquoise rounded'>Reserver Maintenant</Link>
            </p>
        </div>
        <Newsletter />
    </section>
    
    </>
  )
}

export default Home