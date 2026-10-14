// server creation
const express = require("express");

const app = express();
app.use(express.json());

const notes = []

app.post("/notes", (req, res) => {
    notes.push(req.body)
    res.status(201).send("Note added successfully");
    console.log(req.body)
})

app.get("/notes", (req, res) => {
    res.status(200).send(notes)
}
)
app.delete("/notes/:id", (req, res) => {
    const id = req.params.id;
    const index = notes.findIndex(note => note.id === id);
    if (index !== -1) {
        notes.splice(index, 1);
        res.status(200).send("Note deleted successfully");
    } else {
        res.status(404).send("Note not found");
    }
})
module.exports = app;