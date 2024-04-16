const { json } = require('express');
const sql = require('../config/db'); 


exports.getGames = (req, res) => {
    sql`select *
    from games 
  `.then((game) => {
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
    sql`select *
    from games inner join consoles on games.console = consoles.id where games.id = ${req.params.id}
  `.then((game) => {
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
      const url = req.protocole + '://' + req.get('host');
      game.cover = url + '/'+ req.file.filename;
    }
    sql`
    insert into games (name, console, cover) values (${game.name}, ${game.console == "" ? null : game.console}, ${game.cover})
  `.then((result) => {
    res.status(200).json(game); 
  }).catch((error) => {
    console.log(error); 
    res.status(400).json({
      msg: "Une erreur s'est produite",
      error: error    
    })
  })
}

exports.updateClient = (req, res) => {
    const game = req.body;
    console.log(game);

    sql`
    update games set name = ${game.name} , console = ${game.console} , cover = ${game.cover}where id = ${req.params.id}
  `.then(() => {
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
    sql`
    delete from games  where id = ${req.params.id}
  `.then(() => {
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
    sql`select *
    from consoles
  `.then((console) => {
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
    sql`
    select *
    from consoles  where id = ${req.params.id}
  `.then((console) => {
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
      const url = req.protocole + '://' + req.get('host');
      console.icon = url + '/'+ req.file.filename;
    }

    sql`
    insert into consoles (name, icon) values (${console.name}, ${console.icon})
  `.then(() => {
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
      const url = req.protocole + '://' + req.get('host');
      console.icon = url + '/images/consoles/'+ req.file.filename;
    }
    sql`
    update consoles set name = ${console.name} , console = ${console.icon}  where id = ${req.params.id}
  `.then(() => {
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
    sql`
    delete from consoles  where id = ${req.params.id}
  `.then(() => {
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