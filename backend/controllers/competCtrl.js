const { json } = require('express');
const sql = require('../config/db'); 


exports.getCompetitions = (req, res) => {
    const query = `
    select *
    from competitions order by moment desc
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
  const n = parseInt(req.params.number);
    const query = `
    select *
    from competitions order by moment desc limit ? 
  `
  sql.executeQuery(query, [n]).then((compet) => {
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
      const url = 'https://' + req.get('host');
      compet.flyer = url + '/'+ req.file.filename;
    } else {
      compet.flyer = null;
    }

    const query = `
    insert into competitions (name, flyer, date, description, price, game, nbr_participants, moment) values (?, ?, ?, ?, ?, ?, ?, NOW())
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
      const url = 'https://' + req.get('host');
      compet.flyer = url + '/'+ req.file.filename;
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

exports.getAllParticipants = (req, res) => {
    const query = `
    select *
    from participants where comp_id = ?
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
    console.log(part)
    const query = `
    insert into participants (client_id, comp_id, moment) values (?, ?, NOW())
  `;
  sql.executeQuery(query, [part.client_id, parseInt(part.competition_id)]).then(() => {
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
exports.validateParticipant = (req, res) => {
    const query = `
    update participants set status = 1 where id = ?
  `;
  sql.executeQuery(query, [parseInt(req.params.id)]).then(() => {
    res.status(200).json({
      status: true, 
      msg: "Participant validé"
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
    res.status(400).json({
        msg: "Une erreur s'est produite", 
        error: error
    })
  })
}
