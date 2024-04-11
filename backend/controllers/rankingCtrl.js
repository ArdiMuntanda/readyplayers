    const { json } = require('express');
    const sql = require('../config/db'); 


    exports.getRankings = (req, res) => {
        sql`
        select *
        from classements
    `.then((ranks) => {
        console.log(ranks); 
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
        sql`
        select *
        from classements order by id desc limit ${req.params.number} 
    `.then((ranking) => {
        console.log(ranking); 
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
        sql`
        select *
        from classements where id = ${req.params.id}
    `.then((ranking) => {
        console.log(ranking);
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
        if (req.file) {
        const url = req.protocole + '://' + req.get('host');
        ranking.flyer = url + '/images/flyers/'+ req.file.filename;
        } else {
            ranking.flyer = null;
        }

        sql`
        insert into competitions (name, classement, game) values (${ranking.name}, ${ranking.classement}, ${ranking.game})
    `.then((result) => {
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
        sql`
        delete from classements  where id = ${req.params.id}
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

