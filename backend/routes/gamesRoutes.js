const express = require('express');
const Router = express.Router(); 
const gamesCtrl = require('../controllers/gamesCtrl');

Router.get("/", gamesCtrl.getGames);
Router.get('/:id', gamesCtrl.getOneGame);
Router.post('/', gamesCtrl.createGame);
Router.put('/:id', gamesCtrl.updateGame);
Router.delete('/:id', gamesCtrl.deleteGame);
Router.get("/consoles/", gamesCtrl.getConsoles);
Router.get('/consoles/:id', gamesCtrl.getOneConsole);
Router.post('/consoles/', gamesCtrl.createConsole);
Router.put('//consoles:id', gamesCtrl.updateConsole);
Router.delete('/consoles/:id', gamesCtrl.deleteConsole);

module.exports = Router; 