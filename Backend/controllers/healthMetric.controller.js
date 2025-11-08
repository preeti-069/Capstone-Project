const HealthMetric = require('../models/healthMetric.model');

const createMetric = async (req, res) => {
  try {
    const metric = await HealthMetric.create({
      userId: req.user.id,
      ...req.body
    });
    res.status(201).json(metric);
  } catch (err) {
    res.status(500).json({ message: "Error creating metric", err });
  }
};

const getMetrics = async (req, res) => {
  const { date } = req.query;
  try {
    const metrics = await HealthMetric.find({
      userId: req.user.id,
      ...(date && { date: new Date(date) })
    });
    res.json(metrics);
  } catch (err) {
    res.status(500).json({ message: "Error fetching metrics", err });
  }
};

const getTodayMetric = async (req, res) => {
  try {
    const userId = req.user.id;
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const metric = await HealthMetric.findOne({
      userId,
      date: { $gte: startOfDay },
    }).sort({ date: -1 }); // in case multiple entries

    if (!metric) {
      return res.json({
        steps: 0,
        heartRate: 0,
        sleepHours: 0,
        hydrationLiters: 0,
      });
    }

    res.json({
      steps: metric.steps || 0,
      heartRate: metric.heartRate || 0,
      sleepHours: metric.sleepHours || 0,
      hydrationLiters: metric.hydrationLiters || 0,
    });
  } catch (err) {
    console.error("Error fetching today's metric:", err);
    res.status(500).json({ message: "Failed to fetch today's metric" });
  }
};

module.exports = { createMetric, getMetrics, getTodayMetric };