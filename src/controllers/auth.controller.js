const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {
    const { name, email, password } = req.body;

    const user = await userModel.create({ name, email, password })

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.status(201).json({ token });
}
module.exports = {registerUser};