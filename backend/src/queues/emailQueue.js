const { Queue } = require("bullmq");
const connection = require("../config/bullmqConnection");

const emailQueue = new Queue("emailQueue", {
  connection,
});

module.exports = emailQueue;