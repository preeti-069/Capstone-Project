const Reminder = require("../models/reminder.model");

const createReminder = async(req,res)=>{
    try {
        const {message,time,frequency} = req.body;

        const newReminder = await new Reminder({
            userId:req.user.id,
            message,
            time,
            frequency
        });
        await newReminder.save();
        res.status(201).json({message:"Reminder created",Reminder:newReminder});
    } catch (error) {
        return res.status(500).json({message:"error creating reminder",error})
    }
}

const getReminders = async(req,res)=>{
    try {
        const reminders = await Reminder.find({userId:req.user.id});
        res.status(201).json({reminders})
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
}

const getReminderById = async(req,res)=>{
    try {
        const reminder = await Reminder.find({_id:req.params.id,userId:req.user.id});
        if(!reminder) return res.status(404).json({message:"reminder not found"});
        res.status(201).json({reminder})
    } catch (err) {
        res.status(500).json({ message: "error fetching reminder" });
    }
}

const updateReminder = async(req,res)=>{
    try {
        const updated = await Reminder.findByIdAndUpdate(
            {_id:req.params.id,userId:req.user.id},
            {$set:req.body},
            {new:true}
        );
        if(!updated) return res.status(404).json({message:"reminder not found"});
        res.status(200).json({message:"reminder created",reminder:updated})
    } catch (err) {
        res.status(500).json({message:"error updating reminder"})
    }
}

const deleteReminder = async(req,res)=>{
    try {
        const deleted = await Reminder.findByIdAndDelete({_id:req.params.id,userId:req.body.id});
        if(!deleted) return res.status(404).json({message:"reminder not found"});
        res.status(200).json({message:"reminder deleted"});
    } catch (err) {
        res.status(500).json({message:"error deleting reminder"})
    }
}

module.exports = { createReminder,getReminders,getReminderById,updateReminder,deleteReminder }