const express = require('express');
const multer = require('multer');
const { uploadFile } = require('../services/storage.service');
const Post = require('./models/post.model');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());


const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 25 * 1024 * 1024 },
});

app.post('/create-posts', upload.single('image'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'An image file is required.' });
    }

    const caption = req.body.caption?.trim();
    if (!caption) {
        return res.status(400).json({ message: 'A caption is required.' });
    }

    try {
        const result = await uploadFile(req.file.buffer, req.file.originalname);
        const post = await Post.create({ image: result.url, caption });

        return res.status(201).json({
            message: 'Post created successfully',
            post,
        });
    } catch (error) {
        console.error('Post creation failed:', error);
        return res.status(500).json({ message: 'Post creation failed.' });
    }
});

app.get('/create-posts', async (req, res) => {

    const posts = await Post.find();

    return res.status(200).json({
        message: 'Posts fetched successfully',
        posts,
    });
 })

module.exports = app;