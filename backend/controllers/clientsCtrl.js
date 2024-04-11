const { json } = require('express');
const sql = require('../config/db'); 


exports.getClients = (req, res) => {
    sql`
    select *
    from clients
  `.then((clients) => {
    console.log(clients);
    res.status(200).json(clients); 
  }).catch((error) => {
    console.log(error); 
  })  
}

exports.getOneClient = (req, res) => {
    sql`
    select *
    from clients where id = ${req.params.id} or tel = ${req.params.id} 
  `.then((client) => {
    console.log(client);
    res.status(200).json(client); 
  }).catch((error) => {
    console.log(error); 
  })
}

exports.createClient = (req, res) => {
    const client = req.body;
    console.log(client);

    sql`
    insert into clients (avatar, username, fullname, tel) values (${client.avatar}, ${client.username}, ${client.fullname}, ${client.tel})
  `.then((result) => {
    res.status(200).json(client); 
  }).catch((error) => {
    console.log(error); 
  })
}

exports.updateClient = (req, res) => {
    const client = req.body;
    console.log(client);

    sql`
    update clients set avatar = ${client.avatar} , username = ${client.username} , fullname = ${client.fullname}, tel = ${client.tel} where id = ${req.params.id}
  `.then((result) => {
    res.status(200).json(client); 
  }).catch((error) => {
    console.log(error); 
  })
}

exports.deleteClient = (req, res) => {
    sql`
    delete from clients  where id = ${req.params.id}
  `.then((result) => {
    res.status(200).json({
        msg: "le client a été supprimé avec succès"
    }); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
        msg: "Une erreur s'est produite"
    })
  })
}
