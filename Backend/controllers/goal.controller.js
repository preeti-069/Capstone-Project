const Goal = require("../models/goal.model");

const createGoal = async (req,res) =>{
    try {
        const {type, targetValue} = req.body;

        const goal = await Goal.create({
            userId:req.user.id,
            type,
            targetValue
        });
        res.status(201).json({message:"Goal created",goal})
    } catch (error) {
        return res.status(500).json({message:"error creating goal"});
    }
}

const getGoals = async(req,res)=>{
    try {
        const goals = await Goal.find({ userId: req.user.id, isActive: true });
        res.status(200).json(goals);
    } catch (error) {
        return res.status(500).json({message:"error fetching goals",err})
    }
}

const getGoalById = async(req,res)=>{
    try {
        const goal = await Goal.findOne({_id:req.params.id, userId:req.user.id})
        if(!goal) return res.status(404).json({message:"Goal not found"});
        res.status(201).json({goal});
    } catch (error) {
        res.status(500).json({message:"error fetching goal",err});
    }
}

const updateGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (!goal) return res.status(404).json({ message: "Goal not found" });
    res.status(200).json({ message: "Goal updated", goal });
  } catch (err) {
    res.status(500).json({ message: "Error updating goal", err });
  }
};

const deleteGoal = async (req, res) => {
  try {
    const deleted = await Goal.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!deleted) return res.status(404).json({ message: "Goal not found" });
    res.status(200).json({ message: "Goal deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting goal", err });
  }
};



module.exports = { createGoal, getGoals, getGoalById, updateGoal, deleteGoal };