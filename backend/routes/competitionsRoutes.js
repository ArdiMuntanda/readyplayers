const express = require('express');
const Router = express.Router(); 
const competCtrl = require('../controllers/competCtrl');
const multer = require('../config/multerConfig');
Router.get("/", competCtrl.getCompetitions);
Router.get("/n/:number", competCtrl.getNCompetitions);
Router.get('/:id', competCtrl.getOneCompet);
Router.post('/', multer.singleImgUpload('flyer'), competCtrl.createCompetition);
Router.put('/:id', multer.singleImgUpload('flyer'), competCtrl.updateCompetition);
Router.delete('/:id', competCtrl.deleteCompetition);
Router.get("/:compet_id/participants/", competCtrl.getAllParticipants);
Router.post('/participants/', competCtrl.addParticipant);
Router.put('/participants/:id', competCtrl.validateParticipant);
Router.delete('/participant/:id', competCtrl.deleteParticipant);

module.exports = Router; 