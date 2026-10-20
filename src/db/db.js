const mongoose = require('mongoose');

async function connectDB() {

    await mongoose.connect('mongodb+srv://Ritika:Avbgu2Uml3ziXb4A@backend.4iv4eqd.mongodb.net/kunwar')
    
    console.log('MongoDB connected')
    }

module.exports = connectDB;