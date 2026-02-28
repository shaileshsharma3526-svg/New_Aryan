const mongoose = require('mongoose');

const personSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    age:{
        type: Number
    },
    work:{
        type: String,
        enums: ['chef','waiter','manager'],
        required: true
    },
    mobile:{
        type: Number,
        required: true,
        unique: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    adress:{
        type: String
    },
    salary:{
        type: Number,
        required: true
    }
});

const Person = mongoose.model('Person',personSchema);
module.exports = Person;