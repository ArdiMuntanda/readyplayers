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

function Home(props) {
    const [consoles, setConsoles] = useState([]); 
    const [games, setGames] = useState([]);
    const [boardGames, setBoardGames] = useState([]); 
    const [competitions, setCompetitions] = useState([
        {
            id: 1, 
            name: 'competition 1', 
            flyer: '../images/Cybermonday-Social-Media-Banner-2.png', 

        },
        {
            id: 2, 
            name: 'competition 2', 
            flyer: '../images/Competition.svg', 

        },
        {
            id: 3, 
            name: 'competition 2', 
            flyer: '../images/Competition.svg', 

        }
    ]); 
    const [currentCompet, setCurrentCompet] = useState(0);
    const [ranks, setRanks] = useState([
        {
            id: 1 , 
            name: 'Competition Name', 
            classement: [2,2,2,2,2]
        }, 
        {
            id: 2 , 
            name: 'Competition Name', 
            classement: [2,2,2,2,2]
        }, 
        {
            id: 3 , 
            name: 'Competition Name', 
            classement: [2,2,2,2,2]
        }, 
    ]); 
    const [currentRanks, setCurrentRanks] = useState(0);
    
    function previousCompet() {
        if (currentCompet == 0) setCurrentCompet(competitions.length -1);
        else setCurrentCompet(currentCompet-1);
    }
    function nextCompet() {
        if (currentCompet == competitions.length -1) setCurrentCompet(0);
        else setCurrentCompet(currentCompet+1);
    }
    function previousRanks() {
        if (currentRanks == 0) setCurrentRanks(ranks.length -1);
        else setCurrentRanks(currentRanks-1); 
        console.log(currentRanks);
    }
    function nextRanks() {
        if (currentRanks == ranks.length -1) setCurrentRanks(0);
        else setCurrentRanks(currentRanks+1);
        console.log(currentRanks); 
    }
    
    useEffect(() => {
        axios.get('http://localhost:3000/api/games/consoles/').then((response) => {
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
        axios.get('http://localhost:3000/api/games/').then((res) => {
            if(res.data.length != 0) {
                setGames(res.data.filter((game) => game.console !== null));
            }
        })

        return () => {
            setGames([]); 
        }
    }, [])
    useEffect(() => {
        axios.get('http://localhost:3000/api/games/consoles/').then((response) => {
            if(response.length != 0) {
                setBoardGames(response.data.filter((game) => game.console === null ));
            }
        })

        return () => {
            setBoardGames([]); 
        }
    }, [])
  return (
    <>
    <header className='w-100'>
        <Menu />
        <section className='block sm:flex items-center justify-evenly w-[100%] h-[90vh] '>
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
                <h1 className='px-10 py-2 text-white text-4xl font-bold'>Value Statement</h1>
                <p className='text-white px-10 pb-5'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Qui ab neque delectus excepturi aspernatur, fuga aperiam atque molestias ea vitae quae laborum tenetur. Vel mollitia obcaecati hic provident atque et!</p>
                <Link to='/reservations/' className='m-10 px-4 py-1 text-white bg-turquoise rounded'>Reservez</Link>
            </article>
        </section>
    </header>
    <section className=' bg-secondary-bg py-3'>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>What we offer</h2>
        <div className='flex flex-wrap justify-center items-center'>
            <div className=' w-[85%] sm:w-[20%] h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-10 overflow-hidden'>
                <img src="../images/jeux-de-societe.png" alt="" className='h-[20vh] sm:h-[25vh] m-auto'/>
                <h3 className='font-bold text-lg'>Un Lieu de divertissement</h3>
                <p>Découvrez une large variété de jeux, sur différents support, 
dans un espace très confortable.</p>
            </div>
            <div className='w-[85%] sm:w-[20%] h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-10 overflow-hidden'>
                <img src="../images/podium.png" alt="" className='h-[20vh] sm:h-[25vh] m-auto p-4'/>
                <h3 className='font-bold text-lg'>Lieu de compétition</h3>
                <p>Compétissez dans divers tournois et gagnez des prix en tout genre.</p>
            </div>
            <div className='w-[85%] sm:w-[20%] h-[40vh] sm:h-[60vh] bg-primary-bg rounded p-3 text-white text-center m-10 overflow-hidden'>
                <img src="../images/communaute.png" alt="" className='h-[20vh] sm:h-[25vh] m-auto p-4'/>
                <h3 className='font-bold text-lg'>Un Lieu pour Socialiser entre gamer</h3>
                <p>Faites partie de la communauté de jeux vidéo , et de passionné de jeux de societé divers.</p>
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
            {games.length != 0 ? console.log(games)
            : <p className='text-white text-xl h-[20vh]'>Aucun jeux n'as été trouvé ...</p>
            }
        </article>
        <Link to='/jeux/' className='m-10 px-4 py-1 text-white bg-turquoise rounded'>Voir plus</Link>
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
                <div className={`flex  transition ease-out duration-40 items-center justify-around  w-[${competitions.length * 100}%] sm:w-[${competitions.length * 50}%] h-[100%] `} style={{
                    transform: `translateX(${currentCompet*(- 100 / competitions.length)}%)`
                }}>  
                {competitions.map((compet) => <CompetUnit key={compet.id} name={compet.name} cover={compet.flyer} game='Game' />)}
                </div>
            </div>
            <div className='bg-primary-bg p-2 sm:p-3.5 sm:w-15 rounded  h-15 hover:opacity-80 cursor-pointer' onClick={nextCompet}> <img src="../images/icons/next.png" alt="next button" className='w-4'/> </div>
        </>}
            
    </article>
        
        
        
    </section>
    <section className=' bg-primary-bg py-6 px-3 '>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Classements hebdomadaires</h2>
        <article className=' w-[100%]  h-[65vh] sm:h-[75vh] text-white  flex justify-between items-center'>
            {ranks.length === 0 ? <p className='text-white text-xl text-center w-[100%]'>Aucun Classement n'a été trouvé ...</p>
        : <>
            <div className='bg-secondary-bg p-2 sm:p-3.5 sm:w-15 rounded  h-15 hover:opacity-80 cursor-pointer'  onClick={previousRanks}> <img src="../images/icons/previous.png" alt="previous button" className='w-4'/> </div>
            
            <div className='relative w-[85%] h-[100%] overflow-hidden '>
                <div className={`flex  transition ease-out duration-40 items-center justify-around w-[${ranks.length * 100}%] sm:w-[${ranks.length * 50}%] h-[100%] `} style={{
                    transform: `translateX(${- currentRanks * (100 / ranks.length)}%)`
                }}>
                    {ranks.map((rank) => <RankCard key={rank.id} competition={rank.name} ranking={rank.classement} /> )}
                    
                    
                </div>
            </div>
            <div className='bg-secondary-bg p-2 sm:p-3.5 sm:w-15 rounded  h-15 hover:opacity-80 cursor-pointer' onClick={nextRanks}> <img src="../images/icons/next.png" alt="next button" className='w-4'/> </div>
            </>}
        </article>
    </section>
    <section className=' bg-secondary-bg py-3 '>
        <h2 className='text-white text-2xl text-center font-bold  my-4'>Localisation</h2>
        <div className="sm:flex items-center justify-around margin-auto mb-8">
            <img src="../images/location.jpeg" alt="" className='w-[80%] sm:w-[40%]   m-auto border-[2px] border-line-color border-solid p-2 '/>
            <p className='sm:w-[40%] text-center sm:text-left mt-3 text-white'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas ex quidem accusantium atque itaque iure dolore veniam dolorem. <br /><br />
            <Link to='/reservations/' className=' px-4 py-1 text-white bg-turquoise rounded'>Reserver Maintenant</Link>
            </p>
        </div>
        <Newsletter />
    </section>
    
    </>
  )
}

export default Home