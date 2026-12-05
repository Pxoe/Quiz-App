

// Schema for registation, takes in name, email password, and sets role to User as default


const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    type: mongoose.Schema.Types.ObjectId,
    ref: Users,

    name: {type: String, required: true, trim: true},
    email: {type: String, required: true, trim: true, lowercase: true, unique: true},
    password: {type: String, required: true, trim: true},
    role: {
        type: String,
        enum: ['Admin', 'User'],
        default: 'User'

    }
}, {timestamps: true})

module.exports = mongoose.model('User', userSchema)

