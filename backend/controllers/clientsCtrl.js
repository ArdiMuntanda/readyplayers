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
  // users = Result [{ name: "Walter", age: 80 }, { name: 'Murray', age: 68 }, ...]
  
}