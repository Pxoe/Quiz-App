const {mongoose} = require("mongoose");

const resultSchema = mongoose.Schema({
        User: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'

        },

    
        quiz: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'correctAnswers'
        },

        score: Number
    
})


module.exports = mongoose.model('', )
