const db = require('../config/database');

exports.getNotifications = async (req, res) => {
  const userId = req.user.id;

  try {
    const notifications = await db('notifications')
      .select('notifications.*', 'users.username as actor_username', 'users.avatar_url as actor_avatar_url')
      .join('users', 'notifications.actor_id', 'users.id')
      .where({ user_id: userId })
      .orderBy('notifications.created_at', 'desc');

    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching notifications', error: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  const userId = req.user.id;

  try {
    await db('notifications').where({ user_id: userId }).update({ read: true });
    res.json({ message: 'Notifications marked as read' });
  } catch (error) {
    res.status(500).json({ message: 'Error marking notifications as read', error: error.message });
  }
};
