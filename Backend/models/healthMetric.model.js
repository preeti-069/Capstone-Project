const mongoose = require("mongoose");

const healthMetricSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        require:true
    },
    date:{
        type:Date,
        require:true
    },
    source:{
        type:String,
        enum:["manual","fitbit"],
        default:"manual"
    },
    steps:Number,
    heartRate:Number,
    sleepHours:Number,
    hydrationLiteres:Number
});

const healthMetric = mongoose.model('healthMetric',healthMetricSchema);
module.exports = healthMetric
   