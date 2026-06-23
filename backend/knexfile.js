module.exports = {
  development: {
    client: 'sqlite3',
    connection: {
      filename: './src/database/flux.sqlite'
    },
    useNullAsDefault: true,
    migrations: {
      directory: './src/database/migrations'
    },
    seeds: {
      directory: './src/database/seeds'
    }
  }
};
