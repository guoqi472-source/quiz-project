const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User',
        required: true 
    },
    question: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Question',
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    userAnswer: {
        type: String,
        required: true,
        trim: true
    },
    correctAnswer: {
        type: String,
        required: true,
        trim: true
    },
    isCorrect: {
        type: Boolean,
        required: true
    },
    score: {
        type: Number,
        default: 0
    }
},
{
    timestamps: true
}
)

// Static Method: getUserAttempts - fetch all attempts for a user
attemptSchema.statics.getUserAttempts = async function (userId) {
    return this.find({ user: userId })
        .populate('question')
        .populate('category')
        .sort({ createdAt: -1 });
};

// Static Method: getAttemptsByCategory - fetch attempts for a specific category
attemptSchema.statics.getAttemptsByCategory = async function (userId, categoryId) {
    return this.find({ user: userId, category: categoryId })
        .populate('question')
        .populate('category')
        .sort({ createdAt: -1 });
};

// Static Method: getAttemptStats - fetch a user's statistics for a category
attemptSchema.statics.getAttemptStats = async function (userId, categoryId = null) {
    const matchStage = categoryId 
        ? { $match: { user: mongoose.Types.ObjectId(userId), category: mongoose.Types.ObjectId(categoryId) } }
        : { $match: { user: mongoose.Types.ObjectId(userId) } };

    return this.aggregate([
        matchStage,
        {
            $group: {
                _id: categoryId ? '$category' : null,
                totalAttempts: { $sum: 1 },
                correctAttempts: { $sum: { $cond: ['$isCorrect', 1, 0] } },
                totalScore: { $sum: '$score' }
            }
        }
    ]);
};

module.exports = mongoose.model('Attempt', attemptSchema);