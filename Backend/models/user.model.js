const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    role:{
        type: String,
        enum:['user','admin'],
        default:'user'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    fitbitToken: String,
    fitbitRefresh: String,
    fitbitUserId: String
})

const user =  mongoose.model('User', userSchema);
module.exports = user