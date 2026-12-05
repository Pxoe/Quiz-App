const mongoose = require('mongoose')


//Person id is either admin id or User id. Only admins can create questions. 

const approvalSchema = new mongoose.Schema({

    decision: {
        type: String,
        enum: ["approved", "pending", "rejected"],
        required: true,
        default: "pending"
    },

    admin_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin",
        required: true
    }

},{ timestamps: true })

module.exports = mongoose.model('Approval', approvalSchema)

