const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authenticateToken = require('../middleware/auth');

router.get('/:id/profile', userController.getProfile);
router.post('/:id/follow', authenticateToken, userController.followUser);

module.exports = router;
