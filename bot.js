const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
});

app.command("/hello", async ({ command, ack, respond }) => {
  await ack(); // TRÈS IMPORTANT
  await respond("Bonjour 👋");
});

(async () => {
  await app.start(3000);
  console.log("⚡ Bot démarré");
})();
