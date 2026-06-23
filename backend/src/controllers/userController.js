const db = require('../config/database');
const { calculateAuthenticityScore } = require('../utils/engagement');

const createNotification = async (userId, actorId, type, postId = null) => {
  if (userId === actorId) return;
  await db('notifications').insert({
    user_id: userId,
    actor_id: actorId,
    type,
    post_id: postId
  });
};

exports.getProfile = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await db('users')
      .select('id', 'username', 'email', 'bio', 'avatar_url', 'created_at')
      .where({ id })
      .first();

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const posts = await db('posts').where({ user_id: id }).orderBy('created_at', 'desc');
    const followersCount = await db('follows').where({ following_id: id }).count('id as count').first();
    const followingCount = await db('follows').where({ follower_id: id }).count('id as count').first();

    // Calculate aggregate scores
    let totalLikes = 0;
    let totalDislikes = 0;

    const postsWithCounts = await Promise.all(posts.map(async (post) => {
      const likesCount = await db('likes').where({ post_id: post.id }).count('id as count').first();
      const dislikesCount = await db('dislikes').where({ post_id: post.id }).count('id as count').first();
      
      const likes = likesCount.count;
      const dislikes = dislikesCount.count;
      
      totalLikes += likes;
      totalDislikes += dislikes;

      return {
        ...post,
        likes_count: likes,
        dislikes_count: dislikes,
        authenticity_score: calculateAuthenticityScore(likes, dislikes)
      };
    }));

    res.json({
      ...user,
      posts: postsWithCounts,
      followers_count: followersCount.count,
      following_count: followingCount.count,
      total_likes: totalLikes,
      total_dislikes: totalDislikes,
      authenticity_score: calculateAuthenticityScore(totalLikes, totalDislikes)
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile', error: error.message });
  }
};

exports.followUser = async (req, res) => {
  const targetUserId = req.params.id;
  const followerId = req.user.id;

  if (targetUserId == followerId) {
    return res.status(400).json({ message: 'Cannot follow yourself' });
  }

  try {
    const existingFollow = await db('follows').where({ follower_id: followerId, following_id: targetUserId }).first();
    if (existingFollow) {
      await db('follows').where({ follower_id: followerId, following_id: targetUserId }).delete();
      return res.json({ message: 'Unfollowed user' });
    }

    await db('follows').insert({ follower_id: followerId, following_id: targetUserId });
    await createNotification(targetUserId, followerId, 'follow');

    res.json({ message: 'Followed user' });
  } catch (error) {
    res.status(500).json({ message: 'Error following user', error: error.message });
  }
};
