const db = require('../config/database');
const { calculateAuthenticityScore } = require('../utils/engagement');

const createNotification = async (userId, actorId, type, postId) => {
  if (userId === actorId) return; // Don't notify self
  await db('notifications').insert({
    user_id: userId,
    actor_id: actorId,
    type,
    post_id: postId
  });
};

exports.createPost = async (req, res) => {
  const { image_url, caption } = req.body;
  const userId = req.user.id;

  try {
    const [postId] = await db('posts').insert({
      user_id: userId,
      image_url,
      caption
    });
    res.status(201).json({ id: postId, image_url, caption, user_id: userId });
  } catch (error) {
    res.status(500).json({ message: 'Error creating post', error: error.message });
  }
};

exports.getPost = async (req, res) => {
  const { id } = req.params;

  try {
    const post = await db('posts')
      .select('posts.*', 'users.username', 'users.avatar_url')
      .join('users', 'posts.user_id', 'users.id')
      .where('posts.id', id)
      .first();

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const likesCount = await db('likes').where({ post_id: id }).count('id as count').first();
    const dislikesCount = await db('dislikes').where({ post_id: id }).count('id as count').first();
    
    const likes = likesCount.count;
    const dislikes = dislikesCount.count;

    // Non-anonymous dislikes: get the list of users who disliked
    const dislikers = await db('dislikes')
      .join('users', 'dislikes.user_id', 'users.id')
      .where({ post_id: id })
      .select('users.id', 'users.username');

    const likers = await db('likes')
      .join('users', 'likes.user_id', 'users.id')
      .where({ post_id: id })
      .select('users.id', 'users.username');

    res.json({ 
      ...post, 
      likes_count: likes, 
      dislikes_count: dislikes,
      authenticity_score: calculateAuthenticityScore(likes, dislikes),
      dislikers,
      likers
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching post', error: error.message });
  }
};

exports.likePost = async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  try {
    // Check if already liked
    const existingLike = await db('likes').where({ user_id: userId, post_id: postId }).first();
    if (existingLike) {
      await db('likes').where({ user_id: userId, post_id: postId }).delete();
      return res.json({ message: 'Like removed' });
    }

    // Remove dislike if exists
    await db('dislikes').where({ user_id: userId, post_id: postId }).delete();

    await db('likes').insert({ user_id: userId, post_id: postId });
    
    const post = await db('posts').where({ id: postId }).first();
    await createNotification(post.user_id, userId, 'like', postId);

    res.json({ message: 'Post liked' });
  } catch (error) {
    res.status(500).json({ message: 'Error liking post', error: error.message });
  }
};

exports.dislikePost = async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  try {
    // Check if already disliked
    const existingDislike = await db('dislikes').where({ user_id: userId, post_id: postId }).first();
    if (existingDislike) {
      await db('dislikes').where({ user_id: userId, post_id: postId }).delete();
      return res.json({ message: 'Dislike removed' });
    }

    // Remove like if exists
    await db('likes').where({ user_id: userId, post_id: postId }).delete();

    await db('dislikes').insert({ user_id: userId, post_id: postId });
    
    const post = await db('posts').where({ id: postId }).first();
    await createNotification(post.user_id, userId, 'dislike', postId);

    res.json({ message: 'Post disliked' });
  } catch (error) {
    res.status(500).json({ message: 'Error disliking post', error: error.message });
  }
};
