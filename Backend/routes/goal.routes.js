const express = require('express');
const router = express.Router();
const {
  createGoal,
  getGoals,
  getGoalById,
  updateGoal,
  deleteGoal
} = require('../controllers/goal.controller');
const { verifyToken } = require('../middlewares/VerifyToken');

router.post('/', verifyToken, createGoal);
router.get('/', verifyToken, getGoals);
router.get('/:id', verifyToken, getGoalById);
router.put('/:id', verifyToken, updateGoal);
router.delete('/:id', verifyToken, deleteGoal);

module.exports = router