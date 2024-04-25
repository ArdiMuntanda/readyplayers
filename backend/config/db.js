const mysql = require('mysql');

// Database configuration
const dbConfig = {
  host: '141.95.34.227',
  user: process.env.DB_USER,
  password: process.env.DB_PWD,
  database: process.env.DB_NAME,
  connectionTimeout: 60000,
  acquireTimeout: 60000,
  timeout: 60000
};

// Create a connection pool
const conn = mysql.createConnection(dbConfig);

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

// Function to execute SQL queries
function executeQuery(query, values = []) {
  return new Promise((resolve, reject) => {
    conn.query(query, values, (error, results) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(results);
    });
  });
}

module.exports = {
  executeQuery
};
