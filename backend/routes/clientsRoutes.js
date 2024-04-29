const express = require('express');
const Router = express.Router(); 
const clientsCtrl = require('../controllers/clientsCtrl');

Router.get("/", clientsCtrl.getClients);
Router.get('/:id', clientsCtrl.getOneClient);
Router.get('/tel/:tel', clientsCtrl.getClientFromTel);
Router.post('/', clientsCtrl.createClient);
Router.put('/:id', clientsCtrl.updateClient);
Router.delete('/:id', clientsCtrl.deleteClient);

module.exports = Router; 