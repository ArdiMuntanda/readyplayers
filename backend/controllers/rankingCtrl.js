    const { json } = require('express');
    const sql = require('../config/db'); 


    exports.getRankings = (req, res) => {
        const query = `
        select *
        from classements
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
    exports.getNRankings = (req, res) => {
        const query = `
        select *
        from classements order by id desc limit ? 
    `; 
    sql.executeQuery(query, [req.params.number]).then((ranking) => {
        res.status(200).json(ranking)
    }).catch((error) => {
        console.log(error);
        res.status(400).json({
            msg: "Une erreur s'est produite",
            error: error,
        }) 
    })  
    }

    exports.getOneRanking = (req, res) => {
        const query = `
        select *
        from classements where id = ?
    `;
    sql.executeQuery(query, [req.params.id]).then((ranking) => {
        res.status(200).json(ranking); 
    }).catch((error) => {
        console.log(error); 
        res.status(400).json({
            msg: "Une erreur s'est produite",
            error: error,
        }) 
    })
    }

    exports.createRanking = (req, res) => {
        const ranking = req.body;
        const query = `
        insert into classements (name, classement, game, moment) values (?, ?, ?, NOW())
    `; 
    sql.executeQuery(query, [ranking.name, ranking.classement, ranking.game]).then(() => {
        res.status(200).json(ranking); 
    }).catch((error) => {
        console.log(error); 
        res.status(400).json({
            msg: "Une erreur s'est produite",
            error: error,
        }) 
    })
    }


    exports.deleteRanking = (req, res) => {
        const query = `
        delete from classements  where id = ?
    `;
    sql.executeQuery(query, [req.params.id]).then(() => {
        res.status(200).json({
            msg: "le classement a été supprimée avec succès"
        }); 
    }).catch((error) => {
        console.log(error); 
        res.status(400).json({
            msg: "Une erreur s'est produite"
        })
    })
    }

