const { json } = require('express');
const sql = require('../config/db'); 


exports.getCompetitions = (req, res) => {
    const query = `
    select *
    from competitions
  `
  sql.executeQuery(query).then((compet) => { 
    res.status(200).json(compet)
  }).catch((error) => {
    console.log(error);
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })  
}
exports.getNCompetitions = (req, res) => {
    const query = `
    select *
    from competitions order by id desc limit ? 
  `
  sql.executeQuery(query, [req.params.number]).then((compet) => {
    res.status(200).json(compet)
  }).catch((error) => {
    console.log(error);
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })  
}

exports.getOneCompet = (req, res) => {
    const query = `
    select *
    from competitions where id = ?
  `;
  sql.executeQuery(query, [req.params.id]).then((compet) => {
    res.status(200).json(compet); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })
}

exports.createCompetition = (req, res) => {
    const compet = req.body;
    if (req.file) {
      const url = req.protocole + '://' + req.get('host');
      compet.flyer = url + '/'+ req.file.filename;
    } else {
      compet.flyer = null;
    }

    const query = `
    insert into competitions (name, flyer, date, description, price, game, nbr_participants) values (?, ?, ?, ?, ?, ?, ?)
  `; 
  sql.executeQuery(query, [compet.name, compet.flyer, compet.date, compet.description, compet.price, compet.game, compet.nbr_participants]).then(() => {
    res.status(200).json(compet); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })
}

exports.updateCompetition = (req, res) => {
    const compet = req.body;
    if (req.file) {
      const url = req.protocole + '://' + req.get('host');
      compet.flyer = url + '/images/flyers/'+ req.file.filename;
    } else {
      compet.flyer = null;
    }
    const query =`
    update competitions set name = ?, flyer=?, date = ?, description = ?, price = ?, game = ?, nbr_participants = ?  where id = ?
  `;
  sql.executeQuery(query, [compet.name, compet.flyer,
    compet.date, compet.description, compet.price, compet.game, compet.nbr_participants, req.params.id]).then(() => {
    res.status(200).json(compet); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })
}

exports.deleteCompetition = (req, res) => {
    const query = `
    delete from competitions  where id = ?
  `
  sql.executeQuery(query, [req.params.id]).then(() => {
    res.status(200).json({
        msg: "la competition a été supprimée avec succès"
    }); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite", 
        error: error
    })
  })
}

exports.getAllParticipant = (req, res) => {
    const query = `
    select *
    from participants where competition_id = ?
  `
  sql.executeQuery(query, [req.params.compet_id]).then((participants) => {
    res.status(200).json(participants);
  }).catch((error) => {
    console.log(error);
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })  
}

exports.addParticipant = (req, res) => {
    const part = req.body;
    const query = `
    insert into participants (client_id, competition_id) values (?, ?)
  `;
  sql.executeQuery(query, [part.client_id, part.competition_id]).then(() => {
    res.status(200).json({
      data: part, 
      status: true, 
      msg: "vous êtes inscrit"
    }); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })
}

exports.deleteParticipant = (req, res) => {
    const query = `
    delete from participants  where id = ?
  `; 
  sql.executeQuery(query, [req.params.id]).then(() => {
    res.status(200).json({
        msg: "le participant a été supprimé avec succès"
    }); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite", 
        error: error
    })
  })
}
