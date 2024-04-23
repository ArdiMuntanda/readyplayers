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
const pool = mysql.createPool(dbConfig);

// Function to execute SQL queries
function executeQuery(query, values = []) {
  return new Promise((resolve, reject) => {
    pool.query(query, values, (error, results) => {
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
