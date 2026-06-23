const db = require('../config/database');
const { calculateAuthenticityScore } = require('../utils/engagement');

exports.getFeed = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  try {
    const posts = await db('posts')
      .select('posts.*', 'users.username', 'users.avatar_url')
      .join('users', 'posts.user_id', 'users.id')
      .orderBy('posts.created_at', 'desc')
      .limit(limit)
      .offset(offset);

    // Hydrate posts with counts
    const hydratedPosts = await Promise.all(posts.map(async (post) => {
      const likesCount = await db('likes').where({ post_id: post.id }).count('id as count').first();
      const dislikesCount = await db('dislikes').where({ post_id: post.id }).count('id as count').first();
      
      const likes = likesCount.count;
      const dislikes = dislikesCount.count;

      let userLiked = false;
      let userDisliked = false;
      
      if (req.user) {
        const like = await db('likes').where({ post_id: post.id, user_id: req.user.id }).first();
        const dislike = await db('dislikes').where({ post_id: post.id, user_id: req.user.id }).first();
        userLiked = !!like;
        userDisliked = !!dislike;
      }

      return {
        ...post,
        likes_count: likes,
        dislikes_count: dislikes,
        authenticity_score: calculateAuthenticityScore(likes, dislikes),
        user_liked: userLiked,
        user_disliked: userDisliked
      };
    }));

    res.json(hydratedPosts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching feed', error: error.message });
  }
};
