import axios from 'axios'
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react'
import extractDate from '../utils/dateFormat';

function CompetDetailsAdmin(props) {
    const [participants, setParticipants] = useState([]);
    const [participantsId, setParticipantsId] = useState([]);
    const [msg, setMsg] = useState("");
    useEffect(() => {
        fetchParticipants();

        return () => {
            setParticipants([]);
        }
    } , [])
     
    function fetchParticipants() {
        axios.get("https://server.readyplayers.net/api/competitions/" + props.id + "/participants").then((res) => {
            axios.get("https://server.readyplayers.net/api/clients/" ).then((clients) => {
                let ids = [];
                let part = []; 
                res.data.forEach((participant) => {
                    ids.push({id: participant.id, status: participant.status});
                    part.push(clients.data.find(({id}) => id === participant.client_id));
                })
                setParticipants(part);
                setParticipantsId(ids);
                console.log(participants)
            })
        })
    }
    function deleteParticipant(id) {
        axios.delete('https://server.readyplayers.net/api/competitions/participant/'+ id).then(() => {
            setParticipants(prev => participants.filter((part, index) => index != id))
            setMsg("Le participant vients d'etre supprimé")
            setTimeout(() => {setMsg('')}, 5000)

        }).catch(() => {
            setMsg("Une erreur s'est produite lors de la suppression du participant")
        })
    }
    function validateParticipant(id) {
        console.log(id)
        axios.put("https://server.readyplayers.net/api/competitions/participants/"+ id).then(() =>{
          fetchParticipants(); 
        }).catch(error=>{
          console.log(error); 
        })
    }
  return (
    <>
        <h3 className='text-white font-bold text-2xl my-5 text-center'>{props.name}</h3>
        <div>
            Date: <span>{extractDate(props.date)}</span><br /><br />
            Description: <br />
            <span>{props.description}</span><br /><br />

            Nombre max de participants: <span>{props.nbr_participants}</span><br /><br />
            {participants.length != 0 && <>
            List de participants: <br /><br />
                <section className='sm:flex items-center flex-wrap'>

                </section>
                {participants.length != 0 ? participants.map((part, index) => {
                    return <div key={index} className='flex justify-between items-start rounded w-[90%] sm:w-[40%] bg-secondary-bg rounded mx-4 my-3'>
                        <div className='px-5 py-2'>
                            <h2 className='font-bold'>
                            {part.username != "" ? part.username : part.fullname}

                            </h2>
                            
                            <span className='text-xs'>{part.tel}</span>

                        </div>
                        <div className='flex items-center justify-around pt-3'>
                            {
                                participantsId[index].status == 0 ? <img src="../../images/icons/validate.png" alt="validation icon" className='w-4 mx-2 cursor-pointer opacity-70 hover:opacity-100' onClick={() => validateParticipant(participantsId[index].id)}/>
                                : <img src="../../images/icons/validate green.png" alt="validation icon" className='w-4 mx-2 ' />
                            }
                            <img src="../../images/icons/delete.png" alt="delete icon" className='w-4 mx-2 cursor-pointer opacity-70 hover:opacity-100' onClick={() => deleteParticipant(participantsId[index].id)}/>
                            
                                                    </div>
                    </div>
                }) : null}
            </>}
        </div>
        {msg != "" && <> <br /><p>{msg}</p></>}
    </>
  )
}

export default CompetDetailsAdmin