const express = require('express');
const Router = express.Router(); 
const newsletterCtrl = require('../controllers/newsletterCtrl');

Router.get("/", newsletterCtrl.getRecords);
Router.get('/:id', newsletterCtrl.getOneRecord);
Router.post('/', newsletterCtrl.createRecord);
Router.post('/send/:email', newsletterCtrl.sendMail);
Router.post('/send/all', newsletterCtrl.sendAll);
Router.delete('/:id', newsletterCtrl.deleteRecord);

module.exports = Router; 