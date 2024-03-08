const express = require('express');
const Router = express.Router(); 
const resCtrl = require('../controllers/reservationCtrl');

Router.get("/", resCtrl.getReservations);
Router.get('/:id', resCtrl.getOneReservation);
Router.get('/client/:username', resCtrl.reservationsFromUsername);
Router.post('/', resCtrl.createReservation);
Router.put('/:id', resCtrl.updateReservation);
Router.delete('/:id', resCtrl.deleteReservation);

module.exports = Router; 