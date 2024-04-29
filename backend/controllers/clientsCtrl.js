const { json } = require('express');
const sql = require('../config/db'); 


exports.getClients = (req, res) => {
    const query = `
    select *
    from clients
  `
  sql.executeQuery(query).then((clients) => {
    res.status(200).json(clients); 
  }).catch((error) => {
    res.status(400).json({error: error}); 
    console.log(error); 

  })  
}

exports.getOneClient = (req, res) => {
    const query = `
    SELECT *
    FROM clients WHERE id = ?
  `;
  sql.executeQuery(query, [req.params.id]).then((client) => {
    res.status(200).json(client); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({error: error}); 
  })
}

exports.getClientFromTel = (req, res) => {
  const query = `
  SELECT *
  FROM clients WHERE tel = ? 
`;
sql.executeQuery(query, [req.params.tel]).then((client) => {
  res.status(200).json(client); 
}).catch((error) => {
  console.log(error); 
  res.status(400).json({error: error}); 
})
}

exports.createClient = (req, res) => {
    const client = req.body;
    const query = `
    insert into clients (avatar, username, fullname, tel) values (?, ?, ?, ?)
  `;
  sql.executeQuery(query, [client.avatar, client.username, client.fullname, client.tel]).then((result) => {
    res.status(200).json(result); 
  }).catch((error) => {
    console.log(error);
    res.status(400).json({error: error});  
  })
}

exports.updateClient = (req, res) => {
    const client = req.body;
    const query = `
    update clients set avatar = ${client.avatar} , username = ${client.username} , fullname = ${client.fullname}, tel = ${client.tel} where id = ${req.params.id}
  `;
  sql.executeQuery(query, []).then((result) => {
    res.status(200).json(client); 
  }).catch((error) => {
    console.log(error);
    res.status(400).json({error: error});  
  })
}

exports.deleteClient = (req, res) => {
    const query = `
    delete from clients  where id = ?
  `;
  sql.executeQuery(query, [req.params.id]).then((result) => {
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
