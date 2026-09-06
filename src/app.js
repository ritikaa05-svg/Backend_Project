const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const Post = require('./models/post.model');
const app = express();

const uploadsDirectory = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(uploadsDirectory, { recursive: true });

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadsDirectory)
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
});

const upload = multer({ storage: storage });

app.use(express.json());

app.post('/create-posts',upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'An image file is required' });
        }

        if (!req.body.caption) {
            return res.status(400).json({ message: 'A caption is required' });
        }

        const post = await Post.create({
            Image: req.file.filename,
            caption: req.body.caption
        });

        return res.status(201).json({
            message: 'Post created successfully',
            post
        });
    } catch (error) {
        console.error('Error creating post:', error);
        return res.status(500).json({ message: 'Failed to create post' });
    }
})

module.exports = app;
