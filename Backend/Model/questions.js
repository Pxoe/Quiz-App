const mongoose = require('mongoose')


const quizSchema = new mongoose.Schema({
    title: String,

    questions: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Question'
        }
    ]
}) 

const questionSchema = new mongoose.Schema({
    topic: {
        type: String, 
        required: true,
        index:true
        },

        questionText:{
            type: String,
            required: true
        },

        questionType: {
            type: String,
            required: true,
            enum: ['True and False','Multiple Choice options','Short Answer']
        },


        options: {
            type: [String],
            validate: {
                validator: function(value){
                    if(this.questionType == "Multiple Choice options"){
                        return Array.isArray(value) && value.length>=2;
                    }
                    return true;
                }
            }
        },

        correctAnswers: {
            type: String,
            required: true
        }

    },{timestamps: true});

    



const Quiz = mongoose.model('Quiz', quizSchema)
const Question = mongoose.model('Question', questionSchema);

module.exports ={Quiz, Question};




