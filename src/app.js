//server creation
const express = require("express");

const app = express();

const notes = [];

// Middleware
app.use(express.json());

// Route
app.post("/notes", (req, res) => {
    console.log(req.body);

    res.json({
        message: "Note received",
        data: req.body
    });
});

module.exports = app;