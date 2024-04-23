const pg = require('pg');

const { Client } = pg;

const connectionString = 'postgres://postgres.kmalcurvhchnsykzxifj:LuVSZMgS9EtfxGQV@aws-0-eu-central-1.pooler.supabase.com:6543/postgres'

const client = new Client({

 connectionString,

})

async function displayQueryResults() {

 

   try {

     await client.connect();

 

     const result = await client.query('SELECT NOW()');

     console.log('Query Result:', result.rows);

 

   } catch (error) {

     console.error('Error executing query:', error);

 

   } finally {

     await client.end();

   }

 }

 

 displayQueryResults();