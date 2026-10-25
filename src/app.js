const express = require('express');
const multer = require('multer');
const uploadFile = require('../services/storage.service');
const app = express();
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

app.post('/create-posts', upload.single('image'), async (req, res) => {
    console.log(req.body);
    console.log(req.file);
    const result = await uploadFile.uploadFile(req.file.buffer);
    console.log(result);
    res.status(200).json({ message: 'Post created successfully' });
});

module.exports = app;