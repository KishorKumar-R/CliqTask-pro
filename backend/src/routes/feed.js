const express = require('express');
const router = express.Router();
const feedController = require('../controllers/feedController');
const optionalAuthenticateToken = require('../middleware/optionalAuth');

router.get('/', optionalAuthenticateToken, feedController.getFeed);

module.exports = router;
