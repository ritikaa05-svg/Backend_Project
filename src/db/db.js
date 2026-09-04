const mangoose = require('mongoose');

async function connectDB() {

        await mangoose.connect("mongodb+srv://Ritika:9WAsDJD82ZVJ99RJ@backend.4iv4eqd.mongodb.net/halley")
      
        console.log("Database connected successfully");
    }

module.exports = connectDB;