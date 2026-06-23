const knex = require('knex');
const config = require('./knexfile');
const db = knex(config.development);

async function testMutualExclusivity() {
  console.log('Testing Mutual Exclusivity...');

  const alice = await db('users').where({ username: 'alice' }).first();
  const bob = await db('users').where({ username: 'bob' }).first();
  const bobPost = await db('posts').where({ user_id: bob.id }).first();

  const userId = alice.id;
  const postId = bobPost.id;

  try {
    // 1. Initial State: Ensure clean slate for test
    await db('likes').where({ user_id: userId, post_id: postId }).del();
    await db('dislikes').where({ user_id: userId, post_id: postId }).del();

    // 2. Like the post
    console.log('Liking post...');
    // We can't call the controller directly easily, so let's simulate the logic or use curl if the server is running
    // Actually, let's use CURL to test the ACTUAL API endpoints
    const baseUrl = 'http://localhost:3000/api';
    
    // Login to get token
    const loginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'alice', password: 'password123' })
    });
    const { token } = await loginRes.json();

    // Like
    console.log('Action: Like');
    await fetch(`${baseUrl}/posts/${postId}/like`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    let like = await db('likes').where({ user_id: userId, post_id: postId }).first();
    let dislike = await db('dislikes').where({ user_id: userId, post_id: postId }).first();
    console.log(`State: Like=${!!like}, Dislike=${!!dislike}`);

    // Dislike (should remove like)
    console.log('Action: Dislike');
    await fetch(`${baseUrl}/posts/${postId}/dislike`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    like = await db('likes').where({ user_id: userId, post_id: postId }).first();
    dislike = await db('dislikes').where({ user_id: userId, post_id: postId }).first();
    console.log(`State: Like=${!!like}, Dislike=${!!dislike}`);

    // Like again (should remove dislike)
    console.log('Action: Like');
    await fetch(`${baseUrl}/posts/${postId}/like`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    like = await db('likes').where({ user_id: userId, post_id: postId }).first();
    dislike = await db('dislikes').where({ user_id: userId, post_id: postId }).first();
    console.log(`State: Like=${!!like}, Dislike=${!!dislike}`);

    if (like && !dislike) {
      console.log('SUCCESS: Mutual exclusivity verified via API!');
    } else {
      console.log('FAILURE: Mutual exclusivity failed!');
    }

  } catch (error) {
    console.error('Error during test:', error);
  } finally {
    await db.destroy();
  }
}

testMutualExclusivity();
