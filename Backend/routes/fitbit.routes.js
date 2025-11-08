const express = require("express");
const axios = require("axios");
const router = express.Router();
const querystring = require("querystring");
const { verifyToken } = require("../middlewares/VerifyToken");
const HealthMetric = require("../models/healthMetric.model");
const User = require("../models/user.model");

const client_id = process.env.FITBIT_CLIENT_ID;
const client_secret = process.env.FITBIT_CLIENT_SECRET;
const redirect_uri = "http://localhost:3000/fitbit/callback";

// Step 1: Redirect to Fitbit
router.get("/authorize", verifyToken, (req, res) => {
  const scope = "activity heartrate sleep profile";
  const authUrl = `https://www.fitbit.com/oauth2/authorize?${querystring.stringify({
    response_type: "code",
    client_id,
    redirect_uri,
    scope,
    expires_in: 604800,
  })}`;
  res.redirect(authUrl);
});

// Step 2: Handle callback & store token
router.get("/callback", verifyToken, async (req, res) => {
  const { code } = req.query;

  try {
    const tokenRes = await axios.post(
      "https://api.fitbit.com/oauth2/token",
      querystring.stringify({
        code,
        grant_type: "authorization_code",
        client_id,
        redirect_uri,
      }),
      {
        headers: {
          Authorization:
            "Basic " +
            Buffer.from(`${client_id}:${client_secret}`).toString("base64"),
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const { access_token, refresh_token, user_id } = tokenRes.data;

    // Save to user profile
    await User.findByIdAndUpdate(req.user.id, {
      fitbitToken: access_token,
      fitbitRefresh: refresh_token,
      fitbitUserId: user_id,
    });

    res.send("✅ Fitbit connected! You may now sync your health data.");
  } catch (err) {
    console.error("❌ Fitbit callback error:", err.response?.data || err.message);
    res.status(500).send("Fitbit authorization failed.");
  }
});

// Step 3: Sync today's Fitbit data to HealthMetric
router.post("/sync", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user.fitbitToken) return res.status(403).json({ message: "Fitbit not connected" });

    const headers = {
      Authorization: `Bearer ${user.fitbitToken}`,
    };

    const today = new Date().toISOString().split("T")[0];

    // Steps
    const stepsRes = await axios.get(
      `https://api.fitbit.com/1/user/-/activities/date/${today}.json`,
      { headers }
    );
    const steps = stepsRes.data.summary.steps;

    // Heart rate
    const heartRes = await axios.get(
      `https://api.fitbit.com/1/user/-/activities/heart/date/${today}/1d.json`,
      { headers }
    );
    const hrData = heartRes.data["activities-heart"][0]?.value?.restingHeartRate || 70;

    // Sleep
    const sleepRes = await axios.get(
      `https://api.fitbit.com/1.2/user/-/sleep/date/${today}.json`,
      { headers }
    );
    const sleep = (sleepRes.data?.summary?.totalMinutesAsleep || 0) / 60;

    // Hydration is not available from Fitbit – mock or skip
    const hydration = 0;

    // Save or update HealthMetric
    const metric = await HealthMetric.findOneAndUpdate(
      { userId: req.user.id, date: new Date(today) },
      {
        steps,
        heartRate: hrData,
        sleepHours: sleep,
        hydrationLiters: hydration,
        userId: req.user.id,
        date: new Date(today),
      },
      { upsert: true, new: true }
    );

    res.status(200).json({ message: "✅ Synced Fitbit data", metric });
  } catch (err) {
    console.error("Fitbit sync error:", err.response?.data || err.message);
    res.status(500).json({ message: "Failed to sync Fitbit data" });
  }
});

module.exports = router;