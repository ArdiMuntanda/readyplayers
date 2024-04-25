const { json } = require('express');
const sql = require('../config/db');
const mail = require('../utils/sendEmail');


exports.getRecords = (req, res) => {
    const query = `
    select *
    from newsletter
  `;
  sql.executeQuery(query).then((ranks) => { 
    res.status(200).json(ranks)
  }).catch((error) => {
    console.log(error);
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })  
}

exports.getOneRecord = (req, res) => {
    const query = `
    select *
    from newsletter where id = ?
  `;
  sql.executeQuery(query, [req.params.id]).then((email) => {
    res.status(200).json(email); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })
}

exports.sendMail = (req, res) => {
    const email = req.body;
    mail(email.source, req.params.email, email.subject, email.message).then((response) => {
      res.status(200).json(response); 
    }).catch((error) => {
      console.log(error);
      res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    })
  })
}
exports.sendAll = (req, res) => {
    const email = req.body;
    const query = `
    select email from newsletter 
  `;
  sql.executeQuery(query).then((result) => {
    mail(email.source, result, email.subject, email.message).then((response) => {
      res.status(200).json(response); 
    }).catch((error) => {
      console.log(error);
      res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    })
    })
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })
}
exports.createRecord = (req, res) => {
    const email = req.body;
    if (req.file) {
      const url = req.protocole + '://' + req.get('host');
      email.flyer = url + '/images/flyers/'+ req.file.filename;
    } else {
      email.flyer = null;
    }

    const query = `
    insert into newsletter (email, tel) values (?, ?)
  `;
  sql.executeQuery(query, [email.email, email.tel]).then((result) => {
    res.status(200).json(true); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite",
        error: error,
    }) 
  })
}


exports.deleteRecord = (req, res) => {
    const query = `
    delete from newsletter  where id = ?
  `;
  sql.executeQuery(query, [req.params.id]).then((result) => {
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

