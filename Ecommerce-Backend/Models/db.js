var mysql = require('mysql');

var db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((error) => {
    if (error) {
        console.log("Error connecting to the Database "+error.message);
    }
    else {
        console.log("DB Connection Success !");
    }
})

module.exports = db;