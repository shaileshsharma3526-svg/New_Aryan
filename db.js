const mongoose = require('mongoose');

const MongoUrl = 'mongodb://localhost:27017/Aryan';

mongoose.connect(MongoUrl)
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