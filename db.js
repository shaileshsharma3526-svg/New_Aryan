const mongoose = require('mongoose');
require('dotenv').config();


// const MongoUrl = 'mongodb://localhost:27017/Aryan';
// const mongoUrl = 'mongodb+srv://shaileshsharma3526_db_user:helloworld@cluster01.mwnb6nu.mongodb.net/'
// const MongoUrl = process.env.DB_LOCAL_URL;
const mongoUrl = process.env.DB_URL;

mongoose.connect(mongoUrl)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const db = mongoose.connection;

db.on('connected',() =>{
    console.log('Connect to mongoDB  ');
});

db.on('error',(err) =>{
    console.error("MongoDB Error Connection",err)
}); 

db.on('disconnected',()=>{
    console.log('MongoDB disconnected');
})

module.exports = db;