const express = require("express");
const router = express.Router();
const {
    createReminder,
    getReminders,
    getReminderById,
    updateReminder,
    deleteReminder
} = require("../controllers/reminder.controller");
const {verifyToken} = require("../middlewares/VerifyToken");

router.post('/',verifyToken,createReminder);
router.get('/',verifyToken,getReminders);
router.get('/:id',verifyToken,getReminderById);
router.put('/:id',verifyToken,updateReminder);
router.delete('/:id',verifyToken,deleteReminder);

module.exports = router