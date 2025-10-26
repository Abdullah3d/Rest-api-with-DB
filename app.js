const express = require('express');
const cors = require('cors');
require('./config/db'); // database connection
const app = express();
const usersRoute = require('./routes/users.route');

// use korar jonno
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/api/users', usersRoute);

// home
app.get('/', (req, res) => {
    res.sendFile(__dirname + "/./views/index.html");
})

// Error Handling
app.use((req, res, next) => {
    res.status(404).json({
        "Message": "Route not found",
    });
});

// Server error handling
app.use((err, req, res, next) => {
    res.status(500).json({
        "Message": "Internal Server Error",
    });
});

module.exports = app;