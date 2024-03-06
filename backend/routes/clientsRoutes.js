const express = require('express');
const Router = express.Router(); 
const clientsCtrl = require('../controllers/clientsCtrl');

Router.get("/", clientsCtrl.getClients);

module.exports = Router; 