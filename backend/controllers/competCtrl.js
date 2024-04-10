const { json } = require('express');
const sql = require('../config/db'); 


exports.getCompetitions = (req, res) => {
    sql`
    select *
    from competitions
  `.then((compet) => {
    console.log(compet); 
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
    sql`
    select *
    from competitions order by id desc limit ${req.params.number} 
  `.then((compet) => {
    console.log(compet); 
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
    sql`
    select *
    from competitions where id = ${req.params.id}
  `.then((compet) => {
    console.log(compet);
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
    console.log(compet);
    if (req.file) {
      const url = req.protocole + '://' + req.get('host');
      compet.flyer = url + '/images/flyers/'+ req.file.filename;
    } else {
      compet.flyer = null;
    }

    sql`
    insert into competitions (name, flyer, date, description, price, game, nbr_participants) values (${compet.name}, ${compet.flyer}, ${compet.date}, ${compet.description}, ${compet.price}, ${compet.game}, ${compet.nbr_participants})
  `.then((result) => {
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
    console.log(compet);
    if (req.file) {
      const url = req.protocole + '://' + req.get('host');
      compet.flyer = url + '/images/flyers/'+ req.file.filename;
    } else {
      compet.flyer = null;
    }
    sql`
    update competitions set name = ${compet.name}, flyer=${compet.flyer}, date = ${compet.date}, description = ${compet.description}, price = ${compet.price}, game = ${compet.game}, nbr_participants = ${compet.nbr_participants}  where id = ${req.params.id}
  `.then(() => {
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
    sql`
    delete from competitions  where id = ${req.params.id}
  `.then((result) => {
    res.status(200).json({
        msg: "la competition a été supprimée avec succès"
    }); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite"
    })
  })
}

exports.getAllParticipant = (req, res) => {
    sql`
    select *
    from participants where competition_id = ${req.params.compet_id}
  `.then((compet) => {
    console.log(compet); 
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
    console.log(part);

    sql`
    insert into participants (client_id, competition_id) values (${part.client_id}, ${part.competition_id})
  `.then(() => {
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
    sql`
    delete from participants  where id = ${req.params.id}
  `.then((result) => {
    res.status(200).json({
        msg: "le participant a été supprimé avec succès"
    }); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite"
    })
  })
}
