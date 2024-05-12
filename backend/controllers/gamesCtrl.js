const { json } = require('express');
const sql = require('../config/db'); 


exports.getGames = (req, res) => {
    const query = `select *
    from games order by moment desc
  `
  sql.executeQuery(query).then((game) => {
    res.status(200).json(game); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })  
}
exports.getNGames = (req, res) => {
    const query = `select *
    from games order by moment desc limit ?
  `
  sql.executeQuery(query, [parseInt(req.params.number)]).then((game) => {
    res.status(200).json(game); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })  
}
exports.getBoardgames = (req, res) => {
    const query = `SELECT *
    FROM games WHERE console IS  NULL  
  `
  sql.executeQuery(query).then((game) => {
    res.status(200).json(game); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })  
}

exports.getOneGame = (req, res) => {
    const query = `select *
    from games inner join consoles on games.console = consoles.id where games.id = ?
  `;
  sql.executeQuery(query, [req.params.id]).then((game) => {
    res.status(200).json(game); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}

exports.createGame = (req, res) => {
    const game = req.body;
    if (req.file) {
      const url = 'https://' + req.get('host');
      game.cover = url + '/'+ req.file.filename;
    }
    const query = `
    insert into games (name, console, cover) values (?, ?, ?)
  `;
  sql.executeQuery(query, [game.name, game.console == "" ? null : game.console, game.cover]).then(() => {
    res.status(200).json(game); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}

exports.updateGame = (req, res) => {
    const game = req.body;
    if (req.file) {
      const url = 'https://' + req.get('host');
      game.cover = url + '/'+ req.file.filename;
    }
    const query = `
    update games set name = ? , console = ? , cover = ? where id = ?
  `;
  sql.executeQuery(query, [game.name, game.console, game.cover, req.params.id]).then(() => {
    res.status(200).json(game); 
  }).catch((error) => {
    console.log(error);
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    }) 
  })
}

exports.deleteGame = (req, res) => {
    const query = `
    delete from games  where id = ?
  `;
  sql.executeQuery(query, [req.params.id]).then(() => {
    res.status(200).json({
        msg: "Le jeu a été supprimé avec succès"
    }); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}

exports.getConsoles = (req, res) => {
    const query = `select *
    from consoles order by moment desc
  `;
  sql.executeQuery(query).then((console) => {
    res.status(200).json(console); 
  }).catch((error) => {
    console.log(error);
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    }) 
  })  
}

exports.getOneConsole = (req, res) => {
    const query = `
    select *
    from consoles  where id = ?
  `;
  sql.executeQuery(query, [req.params.id]).then((console) => {
    res.status(200).json(console); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}

exports.createConsole = (req, res) => {
    const console = req.body;
    if (req.file) { 
      const url = 'https://' + req.get('host');
      console.icon = url + '/'+ req.file.filename;
    }

    const query = `
    insert into consoles (name, icon) values (?, ?)
  `;
  sql.executeQuery(query, [console.name, console.icon]).then(() => {
    res.status(200).json(console); 
  }).catch((error) => {
    console.log(error);
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    }) 
  })
}

exports.updateConsole = (req, res) => {
    const console = req.body;
    if (req.file) {
      const url = 'https://' + req.get('host');
      console.icon = url + '/'+ req.file.filename;
    }
    const query = `
    update consoles set name = ? , console = ?  where id = ?
  `;
  sql.executeQuery(query, [console.name, console.icon, req.params.id]).then(() => {
    res.status(200).json(console); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}

exports.deleteConsole = (req, res) => {
    const query = `
    delete from consoles  where id = ?
  `;
  sql.executeQuery(query, [req.params.id]).then(() => {
    res.status(200).json({
        msg: "La console a été supprimé avec succès"
    }); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}