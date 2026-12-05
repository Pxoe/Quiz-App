
const mongoose = require('mongoose')

const adminSchema = new mongoose.Schema({
    title: String,
    question: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question"
    }
}, { timestamps: true })

module.exports = mongoose.model('Admin', adminSchema)
