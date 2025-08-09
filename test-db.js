const mysql = require('mysql2');

const testConn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'bd'
});

testConn.connect(err => {
  if (err) {
    console.error('Connection failed:', err);
    return;
  }
  console.log('✅ Successfully connected to MySQL');
  testConn.end();
});