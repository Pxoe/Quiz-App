const mongoose = require('mongoose')

const questionSchema = new mongoose.Schema({

    questionId: _id,

    questionText: {
        type: String,
        required: true
    },

    questionType: {
        type: String,
        required: true,
        enum: ['True and False', 'Multiple Choice options']
    },

    options: {
        type: [String],
        validate: {
            validator: function (val) {
                if (this.questionType == "Multiple Choice options") {
                    return (Array.isArray(val) && value.length == 4 && val.every(it => typeof it === 'string' && it.trim()!== ''))
                }
            
            return true;
        },
        message: "Multiple choice questions must have exactly 4 non-empty choices."

        }

    },




    correctAnswers: {
        type: [String],
        required: true
    }

}, { timestamps: true });


const attemptSchema = mongoose.attemptSchema({

    user: {
       
        user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Users,
        required: true
    },

    userAnswers: [{

        questionId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Question',
        required: true
      },

      selectedAnswer: {
        type: String,
        required: true
      },

      isCorrect: {
        type: String, 
        default: false
      }


    }]


        
    }

})

module.exports = { Question: mongoose.model('Question', questionSchema)};






