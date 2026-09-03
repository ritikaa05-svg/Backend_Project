// server creation
const express = require("express");

const app = express();

const notes = [];

// Middleware
app.use(express.json());

// POST /notes
app.post("/notes", (req, res) => {
    console.log(req.body);

    notes.push(req.body);

    res.status(201).json({
        message: "Note created successfully",
        data: req.body
    });
});

// GET /notes
app.get("/notes", (req, res) => {
    res.json({
        message: "Notes retrieved successfully",
        notes: notes
    });
});

// delete /notes/:index
app.delete("/notes/:index", (req, res) => {
    const index = parseInt(req.params.index);
    delete notes[index];

    res.json({
        message: "Note deleted successfully",
        notes: notes
    });
});

// patch /notes/:index
app.patch("/notes/:index", (req, res) => {
    const index = parseInt(req.params.index);
    const description = req.body.description;

    notes[index].description = description;

    res.json({
        message: "Note updated successfully",
        notes: notes
    });
});


module.exports = app;