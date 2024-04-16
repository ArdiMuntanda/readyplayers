const sql = require('../config/db'); 


exports.getReservations = (req, res) => {
    sql`
    select *
    from reservations
  `.then((result) => {
    res.status(200).json(result); 
  }).catch((error) => {
    console.log(error);
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    }) 
  })  
}

exports.reservationsFromUsername = (req, res) => {
    sql`
    select *
    from clients inner join reservations  on client_id = clients.id where clients.username = ${req.params.username}
  `.then((result) => {
    res.status(200).json(result); 
  }).catch((error) => {s
    console.log(error);
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    }) 
  })  
}


exports.getOneReservation = (req, res) => {
    sql`
    select *
    from reservations where id = ${req.params.id}
  `.then((result) => {
    res.status(200).json(result); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}

exports.createReservation = (req, res) => {
    const book = req.body;
    sql`
    insert into reservations (client_id, type, duration, players, started_at, tv_spot, date, time) values (${book.client_id}, ${book.type}, ${book.duration}, ${book.players}, ${book.started_at}, ${book.date}, ${book.time},${book.tv_spot})
  `.then((result) => {
    res.status(200).json(book); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}

exports.updateReservation = (req, res) => {
    const book = req.body;
    sql`
    update reservations set client_id = ${book.client_id} ,type = ${book.type}, duration = ${book.duration}, players = ${book.players}, started_at = ${book.started_at}, tv_spot = ${book.tv_spot} where id = ${req.params.id}
  `.then((result) => {
    res.status(200).json(book); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}

exports.deleteReservation = (req, res) => {
    sql`
    delete from reservations  where id = ${req.params.id}
  `.then(() => {
    res.status(200).json({
        msg: "la réservation a été supprimée avec succès"
    }); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}
