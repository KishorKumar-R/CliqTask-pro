exports.up = function(knex) {
  return knex.schema
    .createTable('users', (table) => {
      table.increments('id').primary();
      table.string('username').unique().notNullable();
      table.string('email').unique().notNullable();
      table.string('password').notNullable();
      table.string('bio');
      table.string('avatar_url');
      table.timestamps(true, true);
    })
    .createTable('posts', (table) => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.string('image_url').notNullable();
      table.string('caption');
      table.timestamps(true, true);
    })
    .createTable('likes', (table) => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.integer('post_id').unsigned().references('id').inTable('posts').onDelete('CASCADE');
      table.unique(['user_id', 'post_id']);
      table.timestamps(true, true);
    })
    .createTable('dislikes', (table) => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.integer('post_id').unsigned().references('id').inTable('posts').onDelete('CASCADE');
      table.unique(['user_id', 'post_id']);
      table.timestamps(true, true);
    })
    .createTable('comments', (table) => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.integer('post_id').unsigned().references('id').inTable('posts').onDelete('CASCADE');
      table.text('content').notNullable();
      table.timestamps(true, true);
    })
    .createTable('follows', (table) => {
      table.increments('id').primary();
      table.integer('follower_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.integer('following_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.unique(['follower_id', 'following_id']);
      table.timestamps(true, true);
    })
    .createTable('notifications', (table) => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.integer('actor_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.string('type').notNullable(); // 'like', 'dislike', 'comment', 'follow'
      table.integer('post_id').unsigned().references('id').inTable('posts').onDelete('CASCADE');
      table.boolean('read').defaultTo(false);
      table.timestamps(true, true);
    });
};

exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('notifications')
    .dropTableIfExists('follows')
    .dropTableIfExists('comments')
    .dropTableIfExists('dislikes')
    .dropTableIfExists('likes')
    .dropTableIfExists('posts')
    .dropTableIfExists('users');
};
