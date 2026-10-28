const userModel = require('../models/user.model');

async function registerUser(req, res) {
    const { name, email, password } = req.body;
}
module.exports = {registerUser};