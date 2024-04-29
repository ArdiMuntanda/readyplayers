import React from 'react'

function CompetDetailsAdmin(props) {
  return (
    <>
        {console.log(competitions.find((comp) => comp.id === selectedCompetition))}
        <h3 className='text-white font-bold text-2xl my-5 text-center'>{props.name}</h3>
        <p>
            Date: <span>{props.date}</span><br />
            Description: <br />
            <p>{props.description}</p>

            Nombre max de participants: <span>{props.nbr_participants}</span><br />
        </p>
    </>
  )
}

export default CompetDetailsAdmin