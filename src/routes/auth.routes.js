const express = require('express');
const authController = require('../controllers/auth.controller');

const router = express.Router();

router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
})
module.exports = router;