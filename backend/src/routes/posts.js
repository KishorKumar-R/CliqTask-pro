const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const authenticateToken = require('../middleware/auth');

router.post('/', authenticateToken, postController.createPost);
router.get('/:id', postController.getPost);
router.post('/:id/like', authenticateToken, postController.likePost);
router.post('/:id/dislike', authenticateToken, postController.dislikePost);

module.exports = router;
