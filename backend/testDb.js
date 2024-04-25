const mysql = require('mysql'); 

const conn = mysql.createConnection({
    host: "141.95.34.227",
    user: process.env.DB_USER, 
    password: process.env.DB_PWD,
    database: process.env.DB_NAME,
    connectionTimeout: 60000,
    acquireTimeout: 60000,
    timeout: 60000
});

if (conn.State !== 'connected') {
        // connection is closed, you can reopen it
        conn.connect((error) => {
            if (error) {
                console.log(error);
                throw error;
            } else{
                console.log('Connected successfully');
            }
        });
    } else {
        console.log('already connected');
    }

module.exports = conn;
