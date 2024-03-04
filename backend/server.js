const http = require('http');
const express = require('express');
const port = process.env.PORT || 3000; 
const app = express();
const dotenv = require('dotenv').config(); 
var cors = require('cors');

const clientsRoutes = require("./routes/clientsRoutes")

app.set('port', port);
const server = http.createServer(app);

app.use(cors());
app.use("/api/clients", )

app.listen(port, () => {
    console.log(`listening on port ${port}`); 
})
app.use(express.json()); 