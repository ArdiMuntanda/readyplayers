const http = require('http');
const express = require('express');
const port = process.env.PORT || 3000; 
const app = express();
const dotenv = require('dotenv').config(); 
var cors = require('cors');
const sql = require('./config/db'); 

const clientsRoutes = require("./routes/clientsRoutes");
const reservationRoutes = require("./routes/reservationRoutes")
const gamesRoutes = require("./routes/gamesRoutes");
const competitionsRoutes = require("./routes/competitionsRoutes")
const rankingRoutes = require("./routes/rankingRoutes")
const newsletterRoutes = require("./routes/newsletterRoutes")

app.set('port', port);
const server = http.createServer(app);

app.use(cors());
app.use(express.json());  

app.use(express.static('./images'))
app.use("/api/clients", clientsRoutes); 
app.use("/api/reservations", reservationRoutes); 
app.use("/api/games", gamesRoutes);
app.use("/api/competitions", competitionsRoutes); 
app.use("/api/rankings", rankingRoutes); 
app.use("/api/newsletter", newsletterRoutes);  

app.listen(port, () => {
    console.log(`listening on port ${port}`); 
})