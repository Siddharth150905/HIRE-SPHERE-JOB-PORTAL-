const { URL } = require("url");

const redisUrl = new URL(
  process.env.REDIS_URL || "redis://localhost:6379"
);

const connection = {
  host: redisUrl.hostname,
  port: Number(redisUrl.port || 6379),
  maxRetriesPerRequest: null,
};

if (redisUrl.username) {
  connection.username = decodeURIComponent(redisUrl.username);
}

if (redisUrl.password) {
  connection.password = decodeURIComponent(redisUrl.password);
}

if (redisUrl.protocol === "rediss:") {
  connection.tls = {};
}

const database = redisUrl.pathname.slice(1);

if (database) {
  connection.db = Number(database);
}

module.exports = connection;
