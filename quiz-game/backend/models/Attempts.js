const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User',
        required: true 
    },
    score: {
      type: Number,
      required: true
    },
    
      
    },
    {
        timestamps: true
    }

)

module.exports = mongoose.model('Attempt', attemptSchema);