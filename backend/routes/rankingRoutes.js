const express = require('express');
const Router = express.Router(); 
const rankingCtrl = require('../controllers/rankingCtrl');

Router.get("/", rankingCtrl.getRankings);
Router.get("/n/", rankingCtrl.getNRankings);
Router.get('/:query', rankingCtrl.getOneRanking);
Router.post('/', rankingCtrl.createRanking);
Router.delete('/:id', rankingCtrl.deleteRanking);

module.exports = Router; 