const mongoose = require('mongoose');

async function connectDB() {

    await mongoose.connect('mongodb+srv://Ritika:9WAsDJD82ZVJ99RJ@backend.4iv4eqd.mongodb.net/ritika');
    console.log('Connected to MongoDB');
}

module.exports = connectDB;
