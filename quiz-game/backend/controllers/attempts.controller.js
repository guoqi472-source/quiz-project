const Attempt = require("../models/Attempts");
const Category = require("../models/Category");
const { sendSuccess, sendError } = require("../utils/response");

const createAttempt = async (req, res) => {
    try {
        const { score } = req.body;
        const userId = req.user._id;

        const attempt = await Attempt.create({ user: userId, score });
        return sendSuccess(res, attempt, 201);
    } catch (error) {
        return sendError(res, 500, error.message);
    }
}
exports.createAttempt = async(req,res ) =>{
    try {
       createAttempt(req,res);
    } catch (error) {
        return sendError(res, 500, error.message);
    }
};

const getAllAttempts = async(req, res) =>{

}

