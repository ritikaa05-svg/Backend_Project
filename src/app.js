const express = require('express');

const app = express();

app.use(express.json());

app.post('/create-posts', async (req, res) => {

    console.log(req.body);
})

module.exports = app;
