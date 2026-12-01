const mongoose = require('mongoose')

const adminSchema = new mongoose.Schema({
    title: String,
    type: mongoose.Schema.Types.ObjectId,
    ref: Question
})





module.exports = mongoose.model('', a)
