const bcrypt = require('bcryptjs');

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deleting existing data to avoid conflicts
  await knex('notifications').del();
  await knex('follows').del();
  await knex('comments').del();
  await knex('dislikes').del();
  await knex('likes').del();
  await knex('posts').del();
  await knex('users').del();

  const hashedPassword = await bcrypt.hash('password123', 10);

  // 1. Seed Users
  const users = await knex('users').insert([
    {
      username: 'alice',
      email: 'alice@example.com',
      password: hashedPassword,
      bio: 'I love photography and nature.',
      avatar_url: 'https://ui-avatars.com/api/?name=Alice&background=random'
    },
    {
      username: 'bob',
      email: 'bob@example.com',
      password: hashedPassword,
      bio: 'Exploring the world, one city at a time.',
      avatar_url: 'https://ui-avatars.com/api/?name=Bob&background=random'
    },
    {
      username: 'charlie',
      email: 'charlie@example.com',
      password: hashedPassword,
      bio: 'Flux is the future of social media!',
      avatar_url: 'https://ui-avatars.com/api/?name=Charlie&background=random'
    },
    {
      username: 'dana',
      email: 'dana@example.com',
      password: hashedPassword,
      bio: 'Art, design, and all things creative.',
      avatar_url: 'https://ui-avatars.com/api/?name=Dana&background=random'
    },
    {
      username: 'evan',
      email: 'evan@example.com',
      password: hashedPassword,
      bio: 'Just here for the honest feedback.',
      avatar_url: 'https://ui-avatars.com/api/?name=Evan&background=random'
    }
  ]).returning('id');

  // Note: users is an array of objects containing the id if using postgres, 
  // but with sqlite3 it returns the last inserted id or an array depending on knex version.
  // Let's query them back to be safe and get all IDs.
  const allUsers = await knex('users').select('id', 'username');
  const userMap = {};
  allUsers.forEach(u => userMap[u.username] = u.id);

  // 2. Seed Posts
  const postData = [
    { user_id: userMap['alice'], image_url: 'https://picsum.photos/id/10/800/800', caption: 'Beautiful mountains!' },
    { user_id: userMap['alice'], image_url: 'https://picsum.photos/id/20/800/800', caption: 'Quiet time by the lake.' },
    { user_id: userMap['bob'], image_url: 'https://picsum.photos/id/30/800/800', caption: 'The architecture here is stunning.' },
    { user_id: userMap['bob'], image_url: 'https://picsum.photos/id/40/800/800', caption: 'Morning coffee in a new city.' },
    { user_id: userMap['charlie'], image_url: 'https://picsum.photos/id/50/800/800', caption: 'Check out this cool gadget!' },
    { user_id: userMap['charlie'], image_url: 'https://picsum.photos/id/60/800/800', caption: 'Coding late into the night.' },
    { user_id: userMap['dana'], image_url: 'https://picsum.photos/id/70/800/800', caption: 'Abstract patterns in nature.' },
    { user_id: userMap['dana'], image_url: 'https://picsum.photos/id/80/800/800', caption: 'My latest digital art piece.' },
    { user_id: userMap['evan'], image_url: 'https://picsum.photos/id/90/800/800', caption: 'Thinking about the future of tech.' },
    { user_id: userMap['evan'], image_url: 'https://picsum.photos/id/100/800/800', caption: 'Found this hidden gem of a park.' },
    { user_id: userMap['alice'], image_url: 'https://picsum.photos/id/110/800/800', caption: 'Golden hour.' },
    { user_id: userMap['bob'], image_url: 'https://picsum.photos/id/120/800/800', caption: 'Street food adventures.' }
  ];

  await knex('posts').insert(postData);
  const allPosts = await knex('posts').select('id');

  // 3. Seed Likes and Dislikes
  // Alice likes Bob's posts
  const bobsPosts = await knex('posts').where({ user_id: userMap['bob'] }).select('id');
  for (const post of bobsPosts) {
    await knex('likes').insert({ user_id: userMap['alice'], post_id: post.id });
  }

  // Charlie dislikes some of Alice's posts (Honest feedback!)
  const alicesPosts = await knex('posts').where({ user_id: userMap['alice'] }).select('id');
  if (alicesPosts.length > 0) {
    await knex('dislikes').insert({ user_id: userMap['charlie'], post_id: alicesPosts[0].id });
    await knex('likes').insert({ user_id: userMap['dana'], post_id: alicesPosts[0].id });
  }

  // Mixed reactions for Charlie's first post
  const charliesPosts = await knex('posts').where({ user_id: userMap['charlie'] }).select('id');
  if (charliesPosts.length > 0) {
    await knex('likes').insert({ user_id: userMap['bob'], post_id: charliesPosts[0].id });
    await knex('likes').insert({ user_id: userMap['evan'], post_id: charliesPosts[0].id });
    await knex('dislikes').insert({ user_id: userMap['dana'], post_id: charliesPosts[0].id });
  }

  // 4. Seed Comments
  if (alicesPosts.length > 0) {
    await knex('comments').insert([
      { user_id: userMap['bob'], post_id: alicesPosts[0].id, content: 'Wow, such a great view!' },
      { user_id: userMap['charlie'], post_id: alicesPosts[0].id, content: 'The composition feels a bit off to me.' }
    ]);
  }

  // 5. Seed Follows
  await knex('follows').insert([
    { follower_id: userMap['alice'], following_id: userMap['bob'] },
    { follower_id: userMap['bob'], following_id: userMap['alice'] },
    { follower_id: userMap['charlie'], following_id: userMap['alice'] },
    { follower_id: userMap['dana'], following_id: userMap['charlie'] },
    { follower_id: userMap['evan'], following_id: userMap['dana'] },
    { follower_id: userMap['alice'], following_id: userMap['evan'] }
  ]);
};
