const express = require('express');
const Router = express.Router(); 
const gamesCtrl = require('../controllers/gamesCtrl');
const multer = require('../config/multerConfig');

Router.get("/", gamesCtrl.getGames);
Router.get("/n/:number", gamesCtrl.getNGames);
Router.get("/boardgames", gamesCtrl.getBoardgames);
Router.get("/consoles/", gamesCtrl.getConsoles);
Router.get('/:id', gamesCtrl.getOneGame);
Router.post('/', multer.singleImgUpload("cover"), gamesCtrl.createGame);
Router.delete('/:id', gamesCtrl.deleteGame);
Router.get('/consoles/:id', gamesCtrl.getOneConsole);
Router.post('/consoles/', multer.singleImgUpload('icon'), gamesCtrl.createConsole);
Router.put('/consoles/:id', multer.singleImgUpload('icon'), gamesCtrl.updateConsole);
Router.delete('/consoles/:id', gamesCtrl.deleteConsole);

module.exports = Router; 