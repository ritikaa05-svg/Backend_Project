const express = require('express');
const multer = require('multer');
const { uploadFile } = require('../services/storage.service');
const app = express();
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

app.post('/create-posts', upload.single('image'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'An image file is required.' });
    }

    try {
        const result = await uploadFile(req.file.buffer, req.file.originalname);
        return res.status(200).json({
            message: 'Post created successfully',
            imageUrl: result.url,
        });
    } catch (error) {
        console.error('Image upload failed:', error);
        return res.status(500).json({ message: 'Image upload failed.' });
    }
});

module.exports = app;