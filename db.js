const { MongoClient } = require('mongodb');
const uri = 'mongodb://localhost:27017/bd';

async function connectToDB() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    return client.db('bd');
  } catch (err) {
    console.error('Connection error:', err);
    process.exit(1);
  }
}

module.exports = connectToDB;